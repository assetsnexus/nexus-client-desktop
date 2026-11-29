import { jsxs as g, jsx as u, Fragment as be } from "react/jsx-runtime";
import { useMemo as ee, useState as k, useRef as z, useCallback as S, useEffect as q } from "react";
import { describeCanvasPermissions as ke, CanvasErrorCollector as xe, loadCanvasDocument as we, createCanvasWatcher as Ce, createCanvasStreamTransport as Ie, buildCanvasSrcdoc as Ne, createCanvasHostBridge as $e, canvasLabel as Se } from "@nexus/canvas";
function te(e) {
  const t = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), i = (e.capabilities ?? []).join(", "), n = [t ? `tools: ${t}` : "", i ? `capabilities: ${i}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${n ? ` — ${n}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function se(e) {
  const t = ke(e), i = [];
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
    values: t.apps.required.map(te)
  }), t.apps.optional.length && i.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: t.apps.optional.map(te)
  }), i;
}
function je(e, t = "Canvas") {
  return e && e.name || t;
}
function Te(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function Le(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function ne(e) {
  return e <= 0 ? "No errors" : e === 1 ? "1 error" : `${e} errors`;
}
function re(e) {
  if (e.kind === "markdown")
    return [
      `Help me edit the canvas "${e.name}" (markdown).`,
      `fileId: ${e.file.fileId}.`,
      "Read it with anx.storage.file.read-text, then apply changes with anx.storage.file.apply-edits (pass ifMatchRevision from the read).",
      "Make a minimal, targeted edit and explain what you changed."
    ].join(" ");
  const t = e.manifest.entry ?? "index.html", i = se(e.manifest).filter((n) => n.key.startsWith("commands")).flatMap((n) => n.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${t}. Manifest commands: ${i}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
const Ee = ["styles.css", "style.css", "index.css", "app.css"], De = ["app.js", "script.js", "main.js", "index.js"];
function Re(e) {
  return e.kind === "mini-app" ? (e.manifest.entry ?? "index.html").toLowerCase() : "";
}
function oe(e, t) {
  if (e.kind === "mini-app") {
    if (t === "html") return Re(e);
    if (t === "css") return Ee.find((i) => e.fileIds[i]);
    if (t === "js") return De.find((i) => e.fileIds[i]);
  }
}
function ze(e, t) {
  if (e.kind !== "mini-app") return e.kind === "markdown" ? e.file.fileId : void 0;
  const i = oe(e, t);
  return i ? e.fileIds[i] : void 0;
}
function qe(e, t) {
  if (e.kind === "markdown")
    return { revisionNo: e.file.revisionNo, sha256: e.file.sha256 };
  const i = oe(e, t), n = i ? e.files.find((a) => a.name.toLowerCase() === i) : void 0;
  return { revisionNo: n == null ? void 0 : n.revisionNo, sha256: n == null ? void 0 : n.sha256 };
}
function ie(e) {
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
      const n = i === "html" ? e.html : i === "css" ? e.css : e.js, a = ze(e, i);
      !a && !n || (t[i] = { slot: i, fileId: a, text: n, baseText: n, ...qe(e, i) });
    }
  return { kind: e.kind, files: t, dirty: [] };
}
function He(e, t) {
  if (e.kind === "markdown") return "markdown";
  if (!t) return "html";
  const i = Object.values(e.files).find((n) => n.fileId === t);
  return (i == null ? void 0 : i.slot) ?? null;
}
function Oe(e, t) {
  const i = [...t].sort((a, d) => a.start - d.start || a.end - d.end);
  for (let a = 0; a < i.length; a += 1) {
    const d = i[a];
    if (!Number.isFinite(d.start) || !Number.isFinite(d.end))
      return { ok: !1, error: `edit ${a} has a non-numeric range` };
    if (d.start < 0 || d.end < d.start || d.end > e.length)
      return { ok: !1, error: `edit ${a} is out of range` };
    if (a > 0 && d.start < i[a - 1].end)
      return { ok: !1, error: "edits overlap" };
  }
  let n = e;
  for (let a = i.length - 1; a >= 0; a -= 1) {
    const d = i[a];
    n = n.slice(0, d.start) + d.content + n.slice(d.end);
  }
  return { ok: !0, text: n };
}
function Fe(e, t) {
  const i = typeof t.fileId == "string" ? t.fileId : void 0, n = He(e, i);
  if (!n) return { draft: e, result: { ok: !1, error: `unknown file: ${i ?? "(none)"}` } };
  const a = Array.isArray(t.edits) ? t.edits : [], d = [];
  for (const T of a) {
    const N = T && typeof T == "object" ? T : {};
    if (typeof N.content != "string")
      return { draft: e, result: { ok: !1, error: "each edit needs string content" } };
    d.push({ start: Number(N.start), end: Number(N.end), content: N.content });
  }
  if (!d.length) return { draft: e, result: { ok: !1, error: "edits[] is required" } };
  const x = e.files[n];
  if (!x) return { draft: e, result: { ok: !1, error: `no draft for ${n}` } };
  const b = Oe(x.text, d);
  if (!b.ok) return { draft: e, result: b };
  if (!(b.text !== x.text)) return { draft: e, result: { ok: !0, slot: n, changed: !1 } };
  const L = { ...e.files, [n]: { ...x, text: b.text } }, H = e.dirty.includes(n) ? e.dirty : [...e.dirty, n];
  return { draft: { ...e, files: L, dirty: H }, result: { ok: !0, slot: n, changed: !0 } };
}
function Pe(e) {
  return {
    ...e.fileId ? { fileId: e.fileId } : {},
    edits: [{ start: 0, end: e.baseText.length, content: e.text }],
    ...e.revisionNo !== void 0 ? { ifMatchRevision: e.revisionNo } : {},
    ...e.sha256 ? { expectedSha256: e.sha256 } : {}
  };
}
function Me(e, t, i) {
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
  return { ...e, files: a, dirty: e.dirty.filter((d) => d !== t) };
}
function Be(e) {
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
function Ke(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function _e({
  command: e,
  canvas: t,
  theme: i = "dark",
  renderMarkdown: n,
  onEditWithAi: a,
  renderEditAction: d,
  onClose: x,
  onError: b,
  onReady: j,
  watchTransport: L,
  compact: H = !1,
  className: T,
  style: N
}) {
  var Y, Z;
  const f = ee(() => Be(i), [i]), [r, ae] = k(null), [p, E] = k(null), $ = z(null);
  $.current = p;
  const [W, _] = k(null), [O, G] = k(!0), [le, de] = k(!1), [ce, ue] = k(!1), [fe, J] = k(!1), [, D] = k(0), w = z(new xe()), U = z(null), Q = z(null), pe = Ke(t), C = S(async () => {
    G(!0), _(null), J(!1), w.current.clear(), D((s) => s + 1);
    try {
      const s = await we(e, t);
      ae(s), E(ie(s));
    } catch (s) {
      const o = s instanceof Error ? s : new Error(String(s ?? "Canvas failed to load"));
      _(o.message), b == null || b(o);
    } finally {
      G(!1);
    }
  }, [e, pe]);
  q(() => {
    C();
  }, [C]), q(() => {
    if (!r) return;
    const s = r.kind === "markdown" ? { fileId: r.file.fileId, revisionNo: r.file.revisionNo, sha256: r.file.sha256 } : (() => {
      const h = (r.manifest.entry ?? "index.html").toLowerCase(), c = r.files.find((m) => m.name.toLowerCase() === h) ?? r.files[0];
      return { fileId: c == null ? void 0 : c.fileId, revisionNo: c == null ? void 0 : c.revisionNo, sha256: c == null ? void 0 : c.sha256 };
    })();
    if (!s.fileId) return;
    const o = Ce(
      e,
      {
        fileId: s.fileId,
        intervalMs: 3e3,
        initial: { revisionNo: s.revisionNo ?? 0, sha256: s.sha256 },
        transport: L ?? Ie(e, { fileId: s.fileId })
      },
      () => {
        var h;
        (((h = $.current) == null ? void 0 : h.dirty.length) ?? 0) > 0 ? J(!0) : C();
      }
    );
    return o.start(), () => o.stop();
  }, [r, e, C, L]), q(() => {
    const s = (o) => {
      const h = Q.current;
      h && h.handleMessage(o).then(() => D((c) => c + 1));
    };
    return window.addEventListener("message", s), () => window.removeEventListener("message", s);
  }, []);
  const he = ee(() => {
    var c, m, v;
    if (!r || r.kind !== "mini-app") return "";
    const s = ((c = p == null ? void 0 : p.files.html) == null ? void 0 : c.text) ?? r.html, o = ((m = p == null ? void 0 : p.files.css) == null ? void 0 : m.text) ?? r.css, h = ((v = p == null ? void 0 : p.files.js) == null ? void 0 : v.text) ?? r.js;
    return Ne(r.manifest, { html: s, css: o, js: h });
  }, [r, p]), me = S(() => {
    var s;
    !r || r.kind !== "mini-app" || (Q.current = $e({
      manifest: r.manifest,
      target: ((s = U.current) == null ? void 0 : s.contentWindow) ?? null,
      errors: w.current,
      host: {
        command: (o, h) => e.send(o, h)
      },
      onReady: () => D((o) => o + 1)
    }));
  }, [r, e]), I = w.current.count(), F = r && r.kind === "mini-app" ? se(r.manifest) : [], P = je(r, t.name ? Se(t.name) : "Canvas"), ve = S(async () => {
    const s = w.current.toText();
    try {
      await navigator.clipboard.writeText(s);
    } catch {
    }
  }, []), X = S(
    (s) => {
      const o = $.current;
      if (!o) return { ok: !1, error: "Canvas is not ready" };
      const { draft: h, result: c } = Fe(o, s);
      return c.ok && E(h), c;
    },
    []
  ), M = S(async () => {
    var c;
    const s = $.current;
    if (!s || !s.dirty.length) return { ok: !0 };
    let o = s;
    const h = [];
    for (const m of [...s.dirty]) {
      const v = o.files[m];
      if (!(v != null && v.fileId)) {
        h.push(`${m}: no file id`);
        continue;
      }
      try {
        const l = await e.send("anx.storage.file.apply-edits", Pe(v));
        if ((l == null ? void 0 : l.ok) === !1 || typeof (l == null ? void 0 : l.responseCode) == "number" && l.responseCode >= 400) {
          const A = (c = l == null ? void 0 : l.errorObjects) == null ? void 0 : c[0];
          throw new Error((A == null ? void 0 : A.message) || (l == null ? void 0 : l.message) || "Save failed");
        }
        const V = (l == null ? void 0 : l.responseObject) ?? (l == null ? void 0 : l.data) ?? l ?? {};
        o = Me(o, m, {
          revisionNo: Number(V.revisionNo) || v.revisionNo,
          sha256: typeof V.sha256 == "string" ? V.sha256 : v.sha256
        });
      } catch (l) {
        h.push(`${m}: ${l instanceof Error ? l.message : String(l)}`);
      }
    }
    return E(o), h.length ? { ok: !1, message: h.join("; ") } : { ok: !0 };
  }, [e]), B = S(() => {
    E(r ? ie(r) : null);
  }, [r]);
  q(() => {
    if (!(!r || !p || !j))
      return j({
        document: r,
        applyLiveEdit: X,
        save: M,
        discard: B,
        reload: C,
        isDirty: () => {
          var s;
          return (((s = $.current) == null ? void 0 : s.dirty.length) ?? 0) > 0;
        },
        errorsText: () => w.current.toText(),
        readText: (s) => {
          var c, m, v;
          const o = $.current;
          if (!o) return null;
          if (o.kind === "markdown") return ((c = o.files.markdown) == null ? void 0 : c.text) ?? null;
          const h = s ? (m = Object.values(o.files).find((l) => l.fileId === s)) == null ? void 0 : m.slot : "html";
          return h ? ((v = o.files[h]) == null ? void 0 : v.text) ?? null : null;
        }
      }), () => j(null);
  }, [r, p, j, X, M, B, C]);
  const ge = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: H ? 320 : "100%",
    background: f.bg,
    color: f.text,
    border: `1px solid ${f.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...N
  }, ye = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${f.border}`,
    background: f.panel,
    fontSize: 12
  }, y = {
    font: "inherit",
    fontSize: 11,
    color: f.text,
    background: "transparent",
    border: `1px solid ${f.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, K = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: f.muted,
    border: `1px solid ${f.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, R = { color: f.muted, fontSize: 12 };
  return /* @__PURE__ */ g("section", { className: T, style: ge, "aria-label": `Canvas: ${P}`, children: [
    /* @__PURE__ */ g("header", { style: ye, children: [
      /* @__PURE__ */ u("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: P }),
      r ? /* @__PURE__ */ u("span", { style: K, children: Te(r) }) : null,
      r ? /* @__PURE__ */ g("span", { style: R, children: [
        "rev ",
        Le(r)
      ] }) : null,
      /* @__PURE__ */ u("span", { style: { flex: 1 } }),
      r && r.kind === "mini-app" && F.length ? /* @__PURE__ */ u("button", { type: "button", style: y, onClick: () => de((s) => !s), children: "Data access" }) : null,
      /* @__PURE__ */ u(
        "button",
        {
          type: "button",
          style: { ...y, color: I ? f.danger : f.text },
          onClick: () => ue((s) => !s),
          title: "Canvas errors (copy and paste into agent chat)",
          children: ne(I)
        }
      ),
      p && p.dirty.length ? /* @__PURE__ */ g(be, { children: [
        /* @__PURE__ */ u("span", { style: { ...K, color: f.accent }, children: "unsaved" }),
        /* @__PURE__ */ u("button", { type: "button", style: y, onClick: () => void M(), children: "Save" }),
        /* @__PURE__ */ u("button", { type: "button", style: y, onClick: B, children: "Discard" })
      ] }) : null,
      fe ? /* @__PURE__ */ u(
        "span",
        {
          style: { ...K, color: f.accent },
          title: "The file changed on the server. Reload discards your unsaved edits.",
          children: "changed on server"
        }
      ) : null,
      d && r ? d({ prompt: re(r), document: r }) : null,
      !d && a && r ? /* @__PURE__ */ u("button", { type: "button", style: y, onClick: () => a(re(r), r), children: "Edit with AI" }) : null,
      /* @__PURE__ */ u("button", { type: "button", style: y, onClick: () => void C(), disabled: O, children: O ? "Loading…" : "Reload" }),
      x ? /* @__PURE__ */ u("button", { type: "button", style: y, onClick: x, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    le && F.length ? /* @__PURE__ */ g("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${f.border}`, background: f.panel }, children: [
      /* @__PURE__ */ u("p", { style: { ...R, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ u("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: F.map((s) => /* @__PURE__ */ g("li", { children: [
        /* @__PURE__ */ g("strong", { children: [
          s.label,
          ":"
        ] }),
        " ",
        s.values.join(", ")
      ] }, s.key)) })
    ] }) : null,
    ce ? /* @__PURE__ */ g("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${f.border}`, background: f.panel }, children: [
      /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ u("strong", { style: { fontSize: 12 }, children: ne(I) }),
        /* @__PURE__ */ u("button", { type: "button", style: y, onClick: () => void ve(), disabled: !I, children: "Copy errors" }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            style: y,
            onClick: () => {
              w.current.clear(), D((s) => s + 1);
            },
            disabled: !I,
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
            color: I ? f.danger : f.muted,
            whiteSpace: "pre-wrap"
          },
          children: I ? w.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ g("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      O && !r ? /* @__PURE__ */ u("p", { style: { padding: 16, ...R }, children: "Loading canvas…" }) : null,
      W ? /* @__PURE__ */ u("p", { style: { padding: 16, color: f.danger, fontSize: 12 }, role: "alert", children: W }) : null,
      (r == null ? void 0 : r.kind) === "markdown" ? /* @__PURE__ */ g("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        r.truncated ? /* @__PURE__ */ u("p", { style: { ...R, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        n ? n(((Y = p == null ? void 0 : p.files.markdown) == null ? void 0 : Y.text) ?? r.content) : /* @__PURE__ */ u("pre", { style: { whiteSpace: "pre-wrap" }, children: ((Z = p == null ? void 0 : p.files.markdown) == null ? void 0 : Z.text) ?? r.content })
      ] }) : null,
      (r == null ? void 0 : r.kind) === "mini-app" ? /* @__PURE__ */ u(
        "iframe",
        {
          ref: U,
          title: `Canvas: ${P}`,
          sandbox: "allow-scripts",
          srcDoc: he,
          onLoad: me,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  _e as CanvasViewer,
  Fe as applyDraftEdit,
  Oe as applyEditsToText,
  re as buildCanvasEditPrompt,
  ne as canvasErrorSummary,
  Te as canvasKindLabel,
  se as canvasPermissionRows,
  Le as canvasRevision,
  je as canvasTitle,
  ie as createCanvasDraft,
  Pe as draftSavePayload,
  Me as markDraftSaved
};
