import { jsxs as v, jsx as f, Fragment as ye } from "react/jsx-runtime";
import { useMemo as Z, useState as k, useRef as D, useCallback as $, useEffect as R } from "react";
import { describeCanvasPermissions as be, CanvasErrorCollector as ke, loadCanvasDocument as xe, createCanvasWatcher as we, buildCanvasSrcdoc as Ce, createCanvasHostBridge as Ie, canvasLabel as Ne } from "@nexus/canvas";
function ee(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), i = (e.capabilities ?? []).join(", "), n = [t ? `tools: ${t}` : "", i ? `capabilities: ${i}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${n ? ` — ${n}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function ie(e) {
  const t = be(e), i = [];
  return t.requiredCommands.length && i.push({ key: "commands.required", label: "Commands · required", values: t.requiredCommands }), t.optionalCommands.length && i.push({ key: "commands.optional", label: "Commands · optional", values: t.optionalCommands }), t.http.length && i.push({
    key: "http",
    label: "HTTP origins",
    values: t.http.map(
      (n) => `${n.origin} (${(n.methods ?? ["GET"]).join(", ")})${n.reason ? ` — ${n.reason}` : ""}`
    )
  }), t.clientEvents.length && i.push({ key: "events", label: "Client events", values: t.clientEvents }), t.libs.length && i.push({
    key: "libs",
    label: "Libraries",
    values: t.libs.map((n) => n.name ? `${n.name} — ${n.url}` : n.url)
  }), t.apps.required.length && i.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: t.apps.required.map(ee)
  }), t.apps.optional.length && i.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(ee)
  }), i;
}
function $e(e, t = "Canvas") {
  return e && e.name || t;
}
function Se(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function je(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function te(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function ne(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      `fileId: ${e.file.fileId}.`,
      "Read it with anx.storage.file.read-text, then apply changes with anx.storage.file.apply-edits (pass ifMatchRevision from the read).",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html", i = ie(e.manifest).filter((n) => n.key.startsWith("commands")).flatMap((n) => n.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${t}. Manifest commands: ${i}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
const Te = ["styles.css", "style.css", "index.css", "app.css"], Le = ["app.js", "script.js", "main.js", "index.js"];
function Ee(e) {
  return e.kind === "mini-app" ? (e.manifest.entry ?? "index.html").toLowerCase() : "";
}
function se(e, t) {
  if (e.kind === "mini-app") {
    if (t === "html") return Ee(e);
    if (t === "css") return Te.find((i) => e.fileIds[i]);
    if (t === "js") return Le.find((i) => e.fileIds[i]);
  }
}
function De(e, t) {
  if (e.kind !== "mini-app") return e.kind === "markdown" ? e.file.fileId : void 0;
  const i = se(e, t);
  return i ? e.fileIds[i] : void 0;
}
function Re(e, t) {
  if (e.kind === "markdown")
    return { revisionNo: e.file.revisionNo, sha256: e.file.sha256 };
  const i = se(e, t), n = i ? e.files.find((a) => a.name.toLowerCase() === i) : void 0;
  return { revisionNo: n == null ? void 0 : n.revisionNo, sha256: n == null ? void 0 : n.sha256 };
}
function re(e) {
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
    for (const i of ["html", "css", "js"]) {
      const n = i === "html" ? e.html : i === "css" ? e.css : e.js, a = De(e, i);
      !a && !n || (t[i] = { slot: i, fileId: a, text: n, baseText: n, ...Re(e, i) });
    }
  return { kind: e.kind, files: t, dirty: [] };
}
function ze(e, t) {
  if (e.kind === "markdown") return "markdown";
  if (!t) return "html";
  const i = Object.values(e.files).find((n) => n.fileId === t);
  return (i == null ? void 0 : i.slot) ?? null;
}
function qe(e, t) {
  const i = [...t].sort((a, c) => a.start - c.start || a.end - c.end);
  for (let a = 0; a < i.length; a += 1) {
    const c = i[a];
    if (!Number.isFinite(c.start) || !Number.isFinite(c.end))
      return { ok: !1, error: `edit ${a} has a non-numeric range` };
    if (c.start < 0 || c.end < c.start || c.end > e.length)
      return { ok: !1, error: `edit ${a} is out of range` };
    if (a > 0 && c.start < i[a - 1].end)
      return { ok: !1, error: "edits overlap" };
  }
  let n = e;
  for (let a = i.length - 1; a >= 0; a -= 1) {
    const c = i[a];
    n = n.slice(0, c.start) + c.content + n.slice(c.end);
  }
  return { ok: !0, text: n };
}
function He(e, t) {
  const i = typeof t.fileId == "string" ? t.fileId : void 0, n = ze(e, i);
  if (!n) return { draft: e, result: { ok: !1, error: `unknown file: ${i ?? "(none)"}` } };
  const a = Array.isArray(t.edits) ? t.edits : [], c = [];
  for (const j of a) {
    const l = j && typeof j == "object" ? j : {};
    if (typeof l.content != "string")
      return { draft: e, result: { ok: !1, error: "each edit needs string content" } };
    c.push({ start: Number(l.start), end: Number(l.end), content: l.content });
  }
  if (!c.length) return { draft: e, result: { ok: !1, error: "edits[] is required" } };
  const x = e.files[n];
  if (!x) return { draft: e, result: { ok: !1, error: `no draft for ${n}` } };
  const b = qe(x.text, c);
  if (!b.ok) return { draft: e, result: b };
  if (!(b.text !== x.text)) return { draft: e, result: { ok: !0, slot: n, changed: !1 } };
  const z = { ...e.files, [n]: { ...x, text: b.text } }, q = e.dirty.includes(n) ? e.dirty : [...e.dirty, n];
  return { draft: { ...e, files: z, dirty: q }, result: { ok: !0, slot: n, changed: !0 } };
}
function Oe(e) {
  return {
    ...e.fileId ? { fileId: e.fileId } : {},
    edits: [{ start: 0, end: e.baseText.length, content: e.text }],
    ...e.revisionNo !== void 0 ? { ifMatchRevision: e.revisionNo } : {},
    ...e.sha256 ? { expectedSha256: e.sha256 } : {}
  };
}
function Fe(e, t, i) {
  const n = e.files[t];
  if (!n) return e;
  const a = {
    ...e.files,
    [t]: {
      ...n,
      baseText: n.text,
      revisionNo: i.revisionNo ?? n.revisionNo,
      sha256: i.sha256 ?? n.sha256
    }
  };
  return { ...e, files: a, dirty: e.dirty.filter((c) => c !== t) };
}
function Pe(e) {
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
function Me(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function Ae({
  command: e,
  canvas: t,
  theme: i = "dark",
  renderMarkdown: n,
  onEditWithAi: a,
  renderEditAction: c,
  onClose: x,
  onError: b,
  onReady: S,
  compact: z = !1,
  className: q,
  style: j
}) {
  var X, Y;
  const l = Z(() => Pe(i), [i]), [r, oe] = k(null), [p, T] = k(null), N = D(null);
  N.current = p;
  const [A, W] = k(null), [H, _] = k(!0), [ae, le] = k(!1), [de, ce] = k(!1), [ue, G] = k(!1), [, L] = k(0), w = D(new ke()), J = D(null), U = D(null), fe = Me(t), C = $(async () => {
    _(!0), W(null), G(!1), w.current.clear(), L((s) => s + 1);
    try {
      const s = await xe(e, t);
      oe(s), T(re(s));
    } catch (s) {
      const o = s instanceof Error ? s : new Error(String(s ?? "Canvas failed to load"));
      W(o.message), b == null || b(o);
    } finally {
      _(!1);
    }
  }, [e, fe]);
  R(() => {
    C();
  }, [C]), R(() => {
    if (!r) return;
    const s = r.kind === "markdown" ? { fileId: r.file.fileId, revisionNo: r.file.revisionNo, sha256: r.file.sha256 } : (() => {
      const h = (r.manifest.entry ?? "index.html").toLowerCase(), u = r.files.find((m) => m.name.toLowerCase() === h) ?? r.files[0];
      return { fileId: u == null ? void 0 : u.fileId, revisionNo: u == null ? void 0 : u.revisionNo, sha256: u == null ? void 0 : u.sha256 };
    })();
    if (!s.fileId) return;
    const o = we(
      e,
      {
        fileId: s.fileId,
        intervalMs: 3e3,
        initial: { revisionNo: s.revisionNo ?? 0, sha256: s.sha256 }
      },
      () => {
        var h;
        (((h = N.current) == null ? void 0 : h.dirty.length) ?? 0) > 0 ? G(!0) : C();
      }
    );
    return o.start(), () => o.stop();
  }, [r, e, C]), R(() => {
    const s = (o) => {
      const h = U.current;
      h && h.handleMessage(o).then(() => L((u) => u + 1));
    };
    return window.addEventListener("message", s), () => window.removeEventListener("message", s);
  }, []);
  const pe = Z(() => {
    var u, m, g;
    if (!r || r.kind !== "mini-app") return "";
    const s = ((u = p == null ? void 0 : p.files.html) == null ? void 0 : u.text) ?? r.html, o = ((m = p == null ? void 0 : p.files.css) == null ? void 0 : m.text) ?? r.css, h = ((g = p == null ? void 0 : p.files.js) == null ? void 0 : g.text) ?? r.js;
    return Ce(r.manifest, { html: s, css: o, js: h });
  }, [r, p]), he = $(() => {
    var s;
    !r || r.kind !== "mini-app" || (U.current = Ie({
      manifest: r.manifest,
      target: ((s = J.current) == null ? void 0 : s.contentWindow) ?? null,
      errors: w.current,
      host: {
        command: (o, h) => e.send(o, h)
      },
      onReady: () => L((o) => o + 1)
    }));
  }, [r, e]), I = w.current.count(), O = r && r.kind === "mini-app" ? ie(r.manifest) : [], F = $e(r, t.name ? Ne(t.name) : "Canvas"), me = $(async () => {
    const s = w.current.toText();
    try {
      await navigator.clipboard.writeText(s);
    } catch {
    }
  }, []), Q = $(
    (s) => {
      const o = N.current;
      if (!o) return { ok: !1, error: "Canvas is not ready" };
      const { draft: h, result: u } = He(o, s);
      return u.ok && T(h), u;
    },
    []
  ), P = $(async () => {
    var u;
    const s = N.current;
    if (!s || !s.dirty.length) return { ok: !0 };
    let o = s;
    const h = [];
    for (const m of [...s.dirty]) {
      const g = o.files[m];
      if (!(g != null && g.fileId)) {
        h.push(`${m}: no file id`);
        continue;
      }
      try {
        const d = await e.send("anx.storage.file.apply-edits", Oe(g));
        if ((d == null ? void 0 : d.ok) === !1 || typeof (d == null ? void 0 : d.responseCode) == "number" && d.responseCode >= 400) {
          const V = (u = d == null ? void 0 : d.errorObjects) == null ? void 0 : u[0];
          throw new Error((V == null ? void 0 : V.message) || (d == null ? void 0 : d.message) || "Save failed");
        }
        const K = (d == null ? void 0 : d.responseObject) ?? (d == null ? void 0 : d.data) ?? d ?? {};
        o = Fe(o, m, {
          revisionNo: Number(K.revisionNo) || g.revisionNo,
          sha256: typeof K.sha256 == "string" ? K.sha256 : g.sha256
        });
      } catch (d) {
        h.push(`${m}: ${d instanceof Error ? d.message : String(d)}`);
      }
    }
    return T(o), h.length ? { ok: !1, message: h.join("; ") } : { ok: !0 };
  }, [e]), M = $(() => {
    T(r ? re(r) : null);
  }, [r]);
  R(() => {
    if (!(!r || !p || !S))
      return S({
        document: r,
        applyLiveEdit: Q,
        save: P,
        discard: M,
        reload: C,
        isDirty: () => {
          var s;
          return (((s = N.current) == null ? void 0 : s.dirty.length) ?? 0) > 0;
        },
        errorsText: () => w.current.toText(),
        readText: (s) => {
          var u, m, g;
          const o = N.current;
          if (!o) return null;
          if (o.kind === "markdown") return ((u = o.files.markdown) == null ? void 0 : u.text) ?? null;
          const h = s ? (m = Object.values(o.files).find((d) => d.fileId === s)) == null ? void 0 : m.slot : "html";
          return h ? ((g = o.files[h]) == null ? void 0 : g.text) ?? null : null;
        }
      }), () => S(null);
  }, [r, p, S, Q, P, M, C]);
  const ge = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: z ? 320 : "100%",
    background: l.bg,
    color: l.text,
    border: `1px solid ${l.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...j
  }, ve = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${l.border}`,
    background: l.panel,
    fontSize: 12
  }, y = {
    font: "inherit",
    fontSize: 11,
    color: l.text,
    background: "transparent",
    border: `1px solid ${l.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, B = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: l.muted,
    border: `1px solid ${l.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, E = { color: l.muted, fontSize: 12 };
  return /* @__PURE__ */ v("section", { className: q, style: ge, "aria-label": `Canvas: ${F}`, children: [
    /* @__PURE__ */ v("header", { style: ve, children: [
      /* @__PURE__ */ f("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: F }),
      r ? /* @__PURE__ */ f("span", { style: B, children: Se(r) }) : null,
      r ? /* @__PURE__ */ v("span", { style: E, children: [
        "rev ",
        je(r)
      ] }) : null,
      /* @__PURE__ */ f("span", { style: { flex: 1 } }),
      r && r.kind === "mini-app" && O.length ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => le((s) => !s), children: "Data access" }) : null,
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          style: { ...y, color: I ? l.danger : l.text },
          onClick: () => ce((s) => !s),
          title: "Canvas errors (copy and paste into agent chat)",
          children: te(I)
        }
      ),
      p && p.dirty.length ? /* @__PURE__ */ v(ye, { children: [
        /* @__PURE__ */ f("span", { style: { ...B, color: l.accent }, children: "unsaved" }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void P(), children: "Save" }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: M, children: "Discard" })
      ] }) : null,
      ue ? /* @__PURE__ */ f(
        "span",
        {
          style: { ...B, color: l.accent },
          title: "The file changed on the server. Reload discards your unsaved edits.",
          children: "changed on server"
        }
      ) : null,
      c && r ? c({ prompt: ne(r), document: r }) : null,
      !c && a && r ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => a(ne(r), r), children: "Edit with AI" }) : null,
      /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void C(), disabled: H, children: H ? "Loading…" : "Reload" }),
      x ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: x, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    ae && O.length ? /* @__PURE__ */ v("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${l.border}`, background: l.panel }, children: [
      /* @__PURE__ */ f("p", { style: { ...E, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ f("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: O.map((s) => /* @__PURE__ */ v("li", { children: [
        /* @__PURE__ */ v("strong", { children: [
          s.label,
          ":"
        ] }),
        " ",
        s.values.join(", ")
      ] }, s.key)) })
    ] }) : null,
    de ? /* @__PURE__ */ v("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${l.border}`, background: l.panel }, children: [
      /* @__PURE__ */ v("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ f("strong", { style: { fontSize: 12 }, children: te(I) }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void me(), disabled: !I, children: "Copy errors" }),
        /* @__PURE__ */ f(
          "button",
          {
            type: "button",
            style: y,
            onClick: () => {
              w.current.clear(), L((s) => s + 1);
            },
            disabled: !I,
            children: "Clear"
          }
        )
      ] }),
      /* @__PURE__ */ f(
        "pre",
        {
          style: {
            margin: 0,
            maxHeight: 160,
            overflow: "auto",
            fontSize: 11,
            color: I ? l.danger : l.muted,
            whiteSpace: "pre-wrap"
          },
          children: I ? w.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ v("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      H && !r ? /* @__PURE__ */ f("p", { style: { padding: 16, ...E }, children: "Loading canvas…" }) : null,
      A ? /* @__PURE__ */ f("p", { style: { padding: 16, color: l.danger, fontSize: 12 }, role: "alert", children: A }) : null,
      (r == null ? void 0 : r.kind) === "markdown" ? /* @__PURE__ */ v("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        r.truncated ? /* @__PURE__ */ f("p", { style: { ...E, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        n ? n(((X = p == null ? void 0 : p.files.markdown) == null ? void 0 : X.text) ?? r.content) : /* @__PURE__ */ f("pre", { style: { whiteSpace: "pre-wrap" }, children: ((Y = p == null ? void 0 : p.files.markdown) == null ? void 0 : Y.text) ?? r.content })
      ] }) : null,
      (r == null ? void 0 : r.kind) === "mini-app" ? /* @__PURE__ */ f(
        "iframe",
        {
          ref: J,
          title: `Canvas: ${F}`,
          sandbox: "allow-scripts",
          srcDoc: pe,
          onLoad: he,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  Ae as CanvasViewer,
  He as applyDraftEdit,
  qe as applyEditsToText,
  ne as buildCanvasEditPrompt,
  te as canvasErrorSummary,
  Se as canvasKindLabel,
  ie as canvasPermissionRows,
  je as canvasRevision,
  $e as canvasTitle,
  re as createCanvasDraft,
  Oe as draftSavePayload,
  Fe as markDraftSaved
};
