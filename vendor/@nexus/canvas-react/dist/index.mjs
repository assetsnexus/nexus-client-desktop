import { jsxs as g, jsx as u, Fragment as ge } from "react/jsx-runtime";
import { useMemo as Y, useState as C, useRef as D, useCallback as $, useEffect as K } from "react";
import { describeCanvasPermissions as ye, CanvasErrorCollector as be, loadCanvasDocument as ve, buildCanvasSrcdoc as xe, createCanvasHostBridge as ke, canvasLabel as we } from "@nexus/canvas";
function Z(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), r = (e.capabilities ?? []).join(", "), n = [t ? `tools: ${t}` : "", r ? `capabilities: ${r}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${n ? ` — ${n}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function re(e) {
  const t = ye(e), r = [];
  return t.requiredCommands.length && r.push({ key: "commands.required", label: "Commands · required", values: t.requiredCommands }), t.optionalCommands.length && r.push({ key: "commands.optional", label: "Commands · optional", values: t.optionalCommands }), t.http.length && r.push({
    key: "http",
    label: "HTTP origins",
    values: t.http.map(
      (n) => `${n.origin} (${(n.methods ?? ["GET"]).join(", ")})${n.reason ? ` — ${n.reason}` : ""}`
    )
  }), t.clientEvents.length && r.push({ key: "events", label: "Client events", values: t.clientEvents }), t.libs.length && r.push({
    key: "libs",
    label: "Libraries",
    values: t.libs.map((n) => n.name ? `${n.name} — ${n.url}` : n.url)
  }), t.apps.required.length && r.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: t.apps.required.map(Z)
  }), t.apps.optional.length && r.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(Z)
  }), r;
}
function Ce(e, t = "Canvas") {
  return e && e.name || t;
}
function $e(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function Ne(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function ee(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function te(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      `fileId: ${e.file.fileId}.`,
      "Read it with anx.storage.file.read-text, then apply changes with anx.storage.file.apply-edits (pass ifMatchRevision from the read).",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html", r = re(e.manifest).filter((n) => n.key.startsWith("commands")).flatMap((n) => n.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${t}. Manifest commands: ${r}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
const Ie = ["styles.css", "style.css", "index.css", "app.css"], Se = ["app.js", "script.js", "main.js", "index.js"];
function je(e) {
  return e.kind === "mini-app" ? (e.manifest.entry ?? "index.html").toLowerCase() : "";
}
function ie(e, t) {
  if (e.kind === "mini-app") {
    if (t === "html") return je(e);
    if (t === "css") return Ie.find((r) => e.fileIds[r]);
    if (t === "js") return Se.find((r) => e.fileIds[r]);
  }
}
function Te(e, t) {
  if (e.kind !== "mini-app") return e.kind === "markdown" ? e.file.fileId : void 0;
  const r = ie(e, t);
  return r ? e.fileIds[r] : void 0;
}
function Ee(e, t) {
  if (e.kind === "markdown")
    return { revisionNo: e.file.revisionNo, sha256: e.file.sha256 };
  const r = ie(e, t), n = r ? e.files.find((o) => o.name.toLowerCase() === r) : void 0;
  return { revisionNo: n == null ? void 0 : n.revisionNo, sha256: n == null ? void 0 : n.sha256 };
}
function ne(e) {
  const t = {};
  if (e.kind === "markdown")
    t.markdown = {
      slot: "markdown",
      fileId: e.file.fileId,
      text: e.content,
      baseText: e.content,
      revisionNo: e.file.revisionNo,
      sha256: e.file.sha256
    };
  else
    for (const r of ["html", "css", "js"]) {
      const n = r === "html" ? e.html : r === "css" ? e.css : e.js, o = Te(e, r);
      !o && !n || (t[r] = { slot: r, fileId: o, text: n, baseText: n, ...Ee(e, r) });
    }
  return { kind: e.kind, files: t, dirty: [] };
}
function Le(e, t) {
  if (e.kind === "markdown") return "markdown";
  if (!t) return "html";
  const r = Object.values(e.files).find((n) => n.fileId === t);
  return (r == null ? void 0 : r.slot) ?? null;
}
function De(e, t) {
  const r = [...t].sort((o, d) => o.start - d.start || o.end - d.end);
  for (let o = 0; o < r.length; o += 1) {
    const d = r[o];
    if (!Number.isFinite(d.start) || !Number.isFinite(d.end))
      return { ok: !1, error: `edit ${o} has a non-numeric range` };
    if (d.start < 0 || d.end < d.start || d.end > e.length)
      return { ok: !1, error: `edit ${o} is out of range` };
    if (o > 0 && d.start < r[o - 1].end)
      return { ok: !1, error: "edits overlap" };
  }
  let n = e;
  for (let o = r.length - 1; o >= 0; o -= 1) {
    const d = r[o];
    n = n.slice(0, d.start) + d.content + n.slice(d.end);
  }
  return { ok: !0, text: n };
}
function Re(e, t) {
  const r = typeof t.fileId == "string" ? t.fileId : void 0, n = Le(e, r);
  if (!n) return { draft: e, result: { ok: !1, error: `unknown file: ${r ?? "(none)"}` } };
  const o = Array.isArray(t.edits) ? t.edits : [], d = [];
  for (const I of o) {
    const l = I && typeof I == "object" ? I : {};
    if (typeof l.content != "string")
      return { draft: e, result: { ok: !1, error: "each edit needs string content" } };
    d.push({ start: Number(l.start), end: Number(l.end), content: l.content });
  }
  if (!d.length) return { draft: e, result: { ok: !1, error: "edits[] is required" } };
  const x = e.files[n];
  if (!x) return { draft: e, result: { ok: !1, error: `no draft for ${n}` } };
  const v = De(x.text, d);
  if (!v.ok) return { draft: e, result: v };
  if (!(v.text !== x.text)) return { draft: e, result: { ok: !0, slot: n, changed: !1 } };
  const R = { ...e.files, [n]: { ...x, text: v.text } }, z = e.dirty.includes(n) ? e.dirty : [...e.dirty, n];
  return { draft: { ...e, files: R, dirty: z }, result: { ok: !0, slot: n, changed: !0 } };
}
function ze(e) {
  return {
    ...e.fileId ? { fileId: e.fileId } : {},
    edits: [{ start: 0, end: e.baseText.length, content: e.text }],
    ...e.revisionNo !== void 0 ? { ifMatchRevision: e.revisionNo } : {},
    ...e.sha256 ? { expectedSha256: e.sha256 } : {}
  };
}
function qe(e, t, r) {
  const n = e.files[t];
  if (!n) return e;
  const o = {
    ...e.files,
    [t]: {
      ...n,
      baseText: n.text,
      revisionNo: r.revisionNo ?? n.revisionNo,
      sha256: r.sha256 ?? n.sha256
    }
  };
  return { ...e, files: o, dirty: e.dirty.filter((d) => d !== t) };
}
function He(e) {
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
function Oe(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function Me({
  command: e,
  canvas: t,
  theme: r = "dark",
  renderMarkdown: n,
  onEditWithAi: o,
  renderEditAction: d,
  onClose: x,
  onError: v,
  onReady: N,
  compact: R = !1,
  className: z,
  style: I
}) {
  var U, X;
  const l = Y(() => He(r), [r]), [i, se] = C(null), [f, T] = C(null), S = D(null);
  S.current = f;
  const [V, A] = C(null), [q, _] = C(!0), [oe, ae] = C(!1), [le, de] = C(!1), [, E] = C(0), k = D(new be()), G = D(null), J = D(null), ce = Oe(t), j = $(async () => {
    _(!0), A(null), k.current.clear(), E((s) => s + 1);
    try {
      const s = await ve(e, t);
      se(s), T(ne(s));
    } catch (s) {
      const c = s instanceof Error ? s : new Error(String(s ?? "Canvas failed to load"));
      A(c.message), v == null || v(c);
    } finally {
      _(!1);
    }
  }, [e, ce]);
  K(() => {
    j();
  }, [j]), K(() => {
    const s = (c) => {
      const p = J.current;
      p && p.handleMessage(c).then(() => E((m) => m + 1));
    };
    return window.addEventListener("message", s), () => window.removeEventListener("message", s);
  }, []);
  const ue = Y(() => {
    var m, y, h;
    if (!i || i.kind !== "mini-app") return "";
    const s = ((m = f == null ? void 0 : f.files.html) == null ? void 0 : m.text) ?? i.html, c = ((y = f == null ? void 0 : f.files.css) == null ? void 0 : y.text) ?? i.css, p = ((h = f == null ? void 0 : f.files.js) == null ? void 0 : h.text) ?? i.js;
    return xe(i.manifest, { html: s, css: c, js: p });
  }, [i, f]), fe = $(() => {
    var s;
    !i || i.kind !== "mini-app" || (J.current = ke({
      manifest: i.manifest,
      target: ((s = G.current) == null ? void 0 : s.contentWindow) ?? null,
      errors: k.current,
      host: {
        command: (c, p) => e.send(c, p)
      },
      onReady: () => E((c) => c + 1)
    }));
  }, [i, e]), w = k.current.count(), H = i && i.kind === "mini-app" ? re(i.manifest) : [], O = Ce(i, t.name ? we(t.name) : "Canvas"), pe = $(async () => {
    const s = k.current.toText();
    try {
      await navigator.clipboard.writeText(s);
    } catch {
    }
  }, []), W = $(
    (s) => {
      const c = S.current;
      if (!c) return { ok: !1, error: "Canvas is not ready" };
      const { draft: p, result: m } = Re(c, s);
      return m.ok && T(p), m;
    },
    []
  ), F = $(async () => {
    var m;
    const s = S.current;
    if (!s || !s.dirty.length) return { ok: !0 };
    let c = s;
    const p = [];
    for (const y of [...s.dirty]) {
      const h = c.files[y];
      if (!(h != null && h.fileId)) {
        p.push(`${y}: no file id`);
        continue;
      }
      try {
        const a = await e.send("anx.storage.file.apply-edits", ze(h));
        if ((a == null ? void 0 : a.ok) === !1 || typeof (a == null ? void 0 : a.responseCode) == "number" && a.responseCode >= 400) {
          const M = (m = a == null ? void 0 : a.errorObjects) == null ? void 0 : m[0];
          throw new Error((M == null ? void 0 : M.message) || (a == null ? void 0 : a.message) || "Save failed");
        }
        const B = (a == null ? void 0 : a.responseObject) ?? (a == null ? void 0 : a.data) ?? a ?? {};
        c = qe(c, y, {
          revisionNo: Number(B.revisionNo) || h.revisionNo,
          sha256: typeof B.sha256 == "string" ? B.sha256 : h.sha256
        });
      } catch (a) {
        p.push(`${y}: ${a instanceof Error ? a.message : String(a)}`);
      }
    }
    return T(c), p.length ? { ok: !1, message: p.join("; ") } : { ok: !0 };
  }, [e]), P = $(() => {
    T(i ? ne(i) : null);
  }, [i]);
  K(() => {
    if (!(!i || !f || !N))
      return N({
        document: i,
        applyLiveEdit: W,
        save: F,
        discard: P,
        reload: j,
        isDirty: () => {
          var s;
          return (((s = S.current) == null ? void 0 : s.dirty.length) ?? 0) > 0;
        },
        errorsText: () => k.current.toText(),
        readText: (s) => {
          var m, y, h;
          const c = S.current;
          if (!c) return null;
          if (c.kind === "markdown") return ((m = c.files.markdown) == null ? void 0 : m.text) ?? null;
          const p = s ? (y = Object.values(c.files).find((a) => a.fileId === s)) == null ? void 0 : y.slot : "html";
          return p ? ((h = c.files[p]) == null ? void 0 : h.text) ?? null : null;
        }
      }), () => N(null);
  }, [i, f, N, W, F, P, j]);
  const me = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: R ? 320 : "100%",
    background: l.bg,
    color: l.text,
    border: `1px solid ${l.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...I
  }, he = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${l.border}`,
    background: l.panel,
    fontSize: 12
  }, b = {
    font: "inherit",
    fontSize: 11,
    color: l.text,
    background: "transparent",
    border: `1px solid ${l.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, Q = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: l.muted,
    border: `1px solid ${l.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, L = { color: l.muted, fontSize: 12 };
  return /* @__PURE__ */ g("section", { className: z, style: me, "aria-label": `Canvas: ${O}`, children: [
    /* @__PURE__ */ g("header", { style: he, children: [
      /* @__PURE__ */ u("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: O }),
      i ? /* @__PURE__ */ u("span", { style: Q, children: $e(i) }) : null,
      i ? /* @__PURE__ */ g("span", { style: L, children: [
        "rev ",
        Ne(i)
      ] }) : null,
      /* @__PURE__ */ u("span", { style: { flex: 1 } }),
      i && i.kind === "mini-app" && H.length ? /* @__PURE__ */ u("button", { type: "button", style: b, onClick: () => ae((s) => !s), children: "Data access" }) : null,
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          style: { ...b, color: w ? l.danger : l.text },
          onClick: () => de((s) => !s),
          title: "Canvas errors (copy and paste into agent chat)",
          children: ee(w)
        }
      ),
      f && f.dirty.length ? /* @__PURE__ */ g(ge, { children: [
        /* @__PURE__ */ u("span", { style: { ...Q, color: l.accent }, children: "unsaved" }),
        /* @__PURE__ */ u("button", { type: "button", style: b, onClick: () => void F(), children: "Save" }),
        /* @__PURE__ */ u("button", { type: "button", style: b, onClick: P, children: "Discard" })
      ] }) : null,
      d && i ? d({ prompt: te(i), document: i }) : null,
      !d && o && i ? /* @__PURE__ */ u("button", { type: "button", style: b, onClick: () => o(te(i), i), children: "Edit with AI" }) : null,
      /* @__PURE__ */ u("button", { type: "button", style: b, onClick: () => void j(), disabled: q, children: q ? "Loading…" : "Reload" }),
      x ? /* @__PURE__ */ u("button", { type: "button", style: b, onClick: x, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    oe && H.length ? /* @__PURE__ */ g("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${l.border}`, background: l.panel }, children: [
      /* @__PURE__ */ u("p", { style: { ...L, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ u("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: H.map((s) => /* @__PURE__ */ g("li", { children: [
        /* @__PURE__ */ g("strong", { children: [
          s.label,
          ":"
        ] }),
        " ",
        s.values.join(", ")
      ] }, s.key)) })
    ] }) : null,
    le ? /* @__PURE__ */ g("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${l.border}`, background: l.panel }, children: [
      /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ u("strong", { style: { fontSize: 12 }, children: ee(w) }),
        /* @__PURE__ */ u("button", { type: "button", style: b, onClick: () => void pe(), disabled: !w, children: "Copy errors" }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            style: b,
            onClick: () => {
              k.current.clear(), E((s) => s + 1);
            },
            disabled: !w,
            children: "Clear"
          }
        )
      ] }),
      /* @__PURE__ */ u(
        "pre",
        {
          style: {
            margin: 0,
            maxHeight: 160,
            overflow: "auto",
            fontSize: 11,
            color: w ? l.danger : l.muted,
            whiteSpace: "pre-wrap"
          },
          children: w ? k.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ g("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      q && !i ? /* @__PURE__ */ u("p", { style: { padding: 16, ...L }, children: "Loading canvas…" }) : null,
      V ? /* @__PURE__ */ u("p", { style: { padding: 16, color: l.danger, fontSize: 12 }, role: "alert", children: V }) : null,
      (i == null ? void 0 : i.kind) === "markdown" ? /* @__PURE__ */ g("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        i.truncated ? /* @__PURE__ */ u("p", { style: { ...L, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        n ? n(((U = f == null ? void 0 : f.files.markdown) == null ? void 0 : U.text) ?? i.content) : /* @__PURE__ */ u("pre", { style: { whiteSpace: "pre-wrap" }, children: ((X = f == null ? void 0 : f.files.markdown) == null ? void 0 : X.text) ?? i.content })
      ] }) : null,
      (i == null ? void 0 : i.kind) === "mini-app" ? /* @__PURE__ */ u(
        "iframe",
        {
          ref: G,
          title: `Canvas: ${O}`,
          sandbox: "allow-scripts",
          srcDoc: ue,
          onLoad: fe,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  Me as CanvasViewer,
  Re as applyDraftEdit,
  De as applyEditsToText,
  te as buildCanvasEditPrompt,
  ee as canvasErrorSummary,
  $e as canvasKindLabel,
  re as canvasPermissionRows,
  Ne as canvasRevision,
  Ce as canvasTitle,
  ne as createCanvasDraft,
  ze as draftSavePayload,
  qe as markDraftSaved
};
