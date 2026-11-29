import { jsxs as v, jsx as f, Fragment as xe } from "react/jsx-runtime";
import { useMemo as ne, useState as b, useRef as q, useCallback as S, useEffect as L } from "react";
import { describeCanvasPermissions as we, CanvasErrorCollector as Ce, loadCanvasDocument as Ie, createCanvasWatcher as Ne, createCanvasStreamTransport as $e, createCanvasPresence as Se, buildCanvasSrcdoc as je, createCanvasHostBridge as Le, canvasLabel as Te } from "@nexus/canvas";
function re(e) {
  const n = e.tools === "all" ? "all tools" : (e.tools ?? []).join(", "), s = (e.capabilities ?? []).join(", "), i = [n ? `tools: ${n}` : "", s ? `capabilities: ${s}` : ""].filter(Boolean).join("; ");
  return `${e.clientId}${i ? ` — ${i}` : ""}${e.reason ? ` (${e.reason})` : ""}`;
}
function le(e) {
  const n = we(e), s = [];
  return n.requiredCommands.length && s.push({ key: "commands.required", label: "Commands · required", values: n.requiredCommands }), n.optionalCommands.length && s.push({ key: "commands.optional", label: "Commands · optional", values: n.optionalCommands }), n.http.length && s.push({
    key: "http",
    label: "HTTP origins",
    values: n.http.map(
      (i) => `${i.origin} (${(i.methods ?? ["GET"]).join(", ")})${i.reason ? ` — ${i.reason}` : ""}`
    )
  }), n.clientEvents.length && s.push({ key: "events", label: "Client events", values: n.clientEvents }), n.libs.length && s.push({
    key: "libs",
    label: "Libraries",
    values: n.libs.map((i) => i.name ? `${i.name} — ${i.url}` : i.url)
  }), n.apps.required.length && s.push({
    key: "apps.required",
    label: "Nexus apps · required",
    values: n.apps.required.map(re)
  }), n.apps.optional.length && s.push({
    key: "apps.optional",
    label: "Nexus apps · optional",
    values: n.apps.optional.map(re)
  }), s;
}
function Ee(e, n = "Canvas") {
  return e && e.name || n;
}
function De(e) {
  return e ? e.kind === "mini-app" ? "mini-app" : "markdown" : "";
}
function Re(e) {
  return e ? e.kind === "mini-app" ? e.revisionNo : e.file.revisionNo ?? 0 : 0;
}
function ie(e) {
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
  const n = e.manifest.entry ?? "index.html", s = le(e.manifest).filter((i) => i.key.startsWith("commands")).flatMap((i) => i.values).join(", ") || "none declared";
  return [
    `Help me edit the canvas "${e.name}" (mini-app folder).`,
    `folderId: ${e.folderId}${e.workspaceId ? `, workspaceId: ${e.workspaceId}` : ""}.`,
    `Entry: ${n}. Manifest commands: ${s}.`,
    "List the folder with anx.storage.bucket.list-files, read files with anx.storage.file.read-text and patch them with anx.storage.file.apply-edits.",
    "Keep the manifest permissions minimal and do not remove existing functionality."
  ].join(" ");
}
const Pe = ["styles.css", "style.css", "index.css", "app.css"], ze = ["app.js", "script.js", "main.js", "index.js"];
function qe(e) {
  return e.kind === "mini-app" ? (e.manifest.entry ?? "index.html").toLowerCase() : "";
}
function ae(e, n) {
  if (e.kind === "mini-app") {
    if (n === "html") return qe(e);
    if (n === "css") return Pe.find((s) => e.fileIds[s]);
    if (n === "js") return ze.find((s) => e.fileIds[s]);
  }
}
function He(e, n) {
  if (e.kind !== "mini-app") return e.kind === "markdown" ? e.file.fileId : void 0;
  const s = ae(e, n);
  return s ? e.fileIds[s] : void 0;
}
function Oe(e, n) {
  if (e.kind === "markdown")
    return { revisionNo: e.file.revisionNo, sha256: e.file.sha256 };
  const s = ae(e, n), i = s ? e.files.find((o) => o.name.toLowerCase() === s) : void 0;
  return { revisionNo: i == null ? void 0 : i.revisionNo, sha256: i == null ? void 0 : i.sha256 };
}
function oe(e) {
  const n = {};
  if (e.kind === "markdown")
    n.markdown = {
      slot: "markdown",
      fileId: e.file.fileId,
      text: e.content,
      baseText: e.content,
      revisionNo: e.file.revisionNo,
      sha256: e.file.sha256
    };
  else
    for (const s of ["html", "css", "js"]) {
      const i = s === "html" ? e.html : s === "css" ? e.css : e.js, o = He(e, s);
      !o && !i || (n[s] = { slot: s, fileId: o, text: i, baseText: i, ...Oe(e, s) });
    }
  return { kind: e.kind, files: n, dirty: [] };
}
function Fe(e, n) {
  if (e.kind === "markdown") return "markdown";
  if (!n) return "html";
  const s = Object.values(e.files).find((i) => i.fileId === n);
  return (s == null ? void 0 : s.slot) ?? null;
}
function Me(e, n) {
  const s = [...n].sort((o, c) => o.start - c.start || o.end - c.end);
  for (let o = 0; o < s.length; o += 1) {
    const c = s[o];
    if (!Number.isFinite(c.start) || !Number.isFinite(c.end))
      return { ok: !1, error: `edit ${o} has a non-numeric range` };
    if (c.start < 0 || c.end < c.start || c.end > e.length)
      return { ok: !1, error: `edit ${o} is out of range` };
    if (o > 0 && c.start < s[o - 1].end)
      return { ok: !1, error: "edits overlap" };
  }
  let i = e;
  for (let o = s.length - 1; o >= 0; o -= 1) {
    const c = s[o];
    i = i.slice(0, c.start) + c.content + i.slice(c.end);
  }
  return { ok: !0, text: i };
}
function Be(e, n) {
  const s = typeof n.fileId == "string" ? n.fileId : void 0, i = Fe(e, s);
  if (!i) return { draft: e, result: { ok: !1, error: `unknown file: ${s ?? "(none)"}` } };
  const o = e.files[i];
  if (!o) return { draft: e, result: { ok: !1, error: `no draft for ${i}` } };
  const c = [];
  if (typeof n.content == "string")
    c.push({ start: 0, end: o.text.length, content: n.content });
  else {
    const H = Array.isArray(n.edits) ? n.edits : [];
    for (const j of H) {
      const N = j && typeof j == "object" ? j : {};
      if (typeof N.content != "string")
        return { draft: e, result: { ok: !1, error: "each edit needs string content" } };
      c.push({ start: Number(N.start), end: Number(N.end), content: N.content });
    }
    if (!c.length) return { draft: e, result: { ok: !1, error: "edits[] or content is required" } };
  }
  const x = Me(o.text, c);
  if (!x.ok) return { draft: e, result: x };
  if (!(x.text !== o.text)) return { draft: e, result: { ok: !0, slot: i, changed: !1 } };
  const I = { ...e.files, [i]: { ...o, text: x.text } }, E = e.dirty.includes(i) ? e.dirty : [...e.dirty, i];
  return { draft: { ...e, files: I, dirty: E }, result: { ok: !0, slot: i, changed: !0 } };
}
function Ke(e) {
  return {
    ...e.fileId ? { fileId: e.fileId } : {},
    edits: [{ start: 0, end: e.baseText.length, content: e.text }],
    ...e.revisionNo !== void 0 ? { ifMatchRevision: e.revisionNo } : {},
    ...e.sha256 ? { expectedSha256: e.sha256 } : {}
  };
}
function Ve(e, n, s) {
  const i = e.files[n];
  if (!i) return e;
  const o = {
    ...e.files,
    [n]: {
      ...i,
      baseText: i.text,
      revisionNo: s.revisionNo ?? i.revisionNo,
      sha256: s.sha256 ?? i.sha256
    }
  };
  return { ...e, files: o, dirty: e.dirty.filter((c) => c !== n) };
}
function Ae(e) {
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
function We(e) {
  return [e.workspaceId ?? "", e.folderId ?? "", e.fileId ?? "", e.name ?? ""].join("|");
}
function Ue({
  command: e,
  canvas: n,
  theme: s = "dark",
  renderMarkdown: i,
  onEditWithAi: o,
  renderEditAction: c,
  onClose: x,
  onError: T,
  onReady: I,
  watchTransport: E,
  compact: H = !1,
  className: j,
  style: N
}) {
  var ee, te;
  const p = ne(() => Ae(s), [s]), [t, de] = b(null), [h, D] = b(null), $ = q(null);
  $.current = h;
  const [_, G] = b(null), [O, J] = b(!0), [ce, ue] = b(!1), [fe, pe] = b(!1), [he, U] = b(!1), [F, Q] = b([]), [, R] = b(0), k = q(new Ce()), X = q(null), Y = q(null), me = We(n), w = S(async () => {
    J(!0), G(null), U(!1), k.current.clear(), R((r) => r + 1);
    try {
      const r = await Ie(e, n);
      de(r), D(oe(r));
    } catch (r) {
      const l = r instanceof Error ? r : new Error(String(r ?? "Canvas failed to load"));
      G(l.message), T == null || T(l);
    } finally {
      J(!1);
    }
  }, [e, me]);
  L(() => {
    w();
  }, [w]), L(() => {
    if (!t) return;
    const r = t.kind === "markdown" ? { fileId: t.file.fileId, revisionNo: t.file.revisionNo, sha256: t.file.sha256 } : (() => {
      const u = (t.manifest.entry ?? "index.html").toLowerCase(), a = t.files.find((m) => m.name.toLowerCase() === u) ?? t.files[0];
      return { fileId: a == null ? void 0 : a.fileId, revisionNo: a == null ? void 0 : a.revisionNo, sha256: a == null ? void 0 : a.sha256 };
    })();
    if (!r.fileId) return;
    const l = Ne(
      e,
      {
        fileId: r.fileId,
        intervalMs: 3e3,
        initial: { revisionNo: r.revisionNo ?? 0, sha256: r.sha256 },
        transport: E ?? $e(e, { fileId: r.fileId })
      },
      () => {
        var u;
        (((u = $.current) == null ? void 0 : u.dirty.length) ?? 0) > 0 ? U(!0) : w();
      }
    );
    return l.start(), () => l.stop();
  }, [t, e, w, E]), L(() => {
    if (!t) return;
    const r = t.kind === "markdown" ? t.file.fileId : (() => {
      const u = (t.manifest.entry ?? "index.html").toLowerCase(), a = t.files.find((m) => m.name.toLowerCase() === u) ?? t.files[0];
      return a == null ? void 0 : a.fileId;
    })();
    if (!r) return;
    const l = Se(e, {
      fileId: r,
      onPeers: (u) => Q(u)
    });
    return l.start(), () => {
      l.stop(), Q([]);
    };
  }, [t, e]), L(() => {
    const r = (l) => {
      const u = Y.current;
      u && u.handleMessage(l).then(() => R((a) => a + 1));
    };
    return window.addEventListener("message", r), () => window.removeEventListener("message", r);
  }, []);
  const ge = ne(() => {
    var a, m, g;
    if (!t || t.kind !== "mini-app") return "";
    const r = ((a = h == null ? void 0 : h.files.html) == null ? void 0 : a.text) ?? t.html, l = ((m = h == null ? void 0 : h.files.css) == null ? void 0 : m.text) ?? t.css, u = ((g = h == null ? void 0 : h.files.js) == null ? void 0 : g.text) ?? t.js;
    return je(t.manifest, { html: r, css: l, js: u });
  }, [t, h]), ve = S(() => {
    var r;
    !t || t.kind !== "mini-app" || (Y.current = Le({
      manifest: t.manifest,
      target: ((r = X.current) == null ? void 0 : r.contentWindow) ?? null,
      errors: k.current,
      host: {
        command: (l, u) => e.send(l, u)
      },
      onReady: () => R((l) => l + 1)
    }));
  }, [t, e]), C = k.current.count(), M = t && t.kind === "mini-app" ? le(t.manifest) : [], B = Ee(t, n.name ? Te(n.name) : "Canvas"), ye = S(async () => {
    const r = k.current.toText();
    try {
      await navigator.clipboard.writeText(r);
    } catch {
    }
  }, []), Z = S(
    (r) => {
      const l = $.current;
      if (!l) return { ok: !1, error: "Canvas is not ready" };
      const { draft: u, result: a } = Be(l, r);
      return a.ok && D(u), a;
    },
    []
  ), K = S(async () => {
    var a;
    const r = $.current;
    if (!r || !r.dirty.length) return { ok: !0 };
    let l = r;
    const u = [];
    for (const m of [...r.dirty]) {
      const g = l.files[m];
      if (!(g != null && g.fileId)) {
        u.push(`${m}: no file id`);
        continue;
      }
      try {
        const d = await e.send("anx.storage.file.apply-edits", Ke(g));
        if ((d == null ? void 0 : d.ok) === !1 || typeof (d == null ? void 0 : d.responseCode) == "number" && d.responseCode >= 400) {
          const W = (a = d == null ? void 0 : d.errorObjects) == null ? void 0 : a[0];
          throw new Error((W == null ? void 0 : W.message) || (d == null ? void 0 : d.message) || "Save failed");
        }
        const A = (d == null ? void 0 : d.responseObject) ?? (d == null ? void 0 : d.data) ?? d ?? {};
        l = Ve(l, m, {
          revisionNo: Number(A.revisionNo) || g.revisionNo,
          sha256: typeof A.sha256 == "string" ? A.sha256 : g.sha256
        });
      } catch (d) {
        u.push(`${m}: ${d instanceof Error ? d.message : String(d)}`);
      }
    }
    return D(l), u.length ? { ok: !1, message: u.join("; ") } : { ok: !0 };
  }, [e]), V = S(() => {
    D(t ? oe(t) : null);
  }, [t]);
  L(() => {
    if (!(!t || !h || !I))
      return I({
        document: t,
        applyLiveEdit: Z,
        save: K,
        discard: V,
        reload: w,
        isDirty: () => {
          var r;
          return (((r = $.current) == null ? void 0 : r.dirty.length) ?? 0) > 0;
        },
        errorsText: () => k.current.toText(),
        errorsList: () => k.current.list(),
        readText: (r) => {
          var a, m, g;
          const l = $.current;
          if (!l) return null;
          if (l.kind === "markdown") return ((a = l.files.markdown) == null ? void 0 : a.text) ?? null;
          const u = r ? (m = Object.values(l.files).find((d) => d.fileId === r)) == null ? void 0 : m.slot : "html";
          return u ? ((g = l.files[u]) == null ? void 0 : g.text) ?? null : null;
        }
      }), () => I(null);
  }, [t, h, I, Z, K, V, w]);
  const be = {
    display: "flex",
    flexDirection: "column",
    minHeight: 0,
    height: H ? 320 : "100%",
    background: p.bg,
    color: p.text,
    border: `1px solid ${p.border}`,
    borderRadius: 10,
    overflow: "hidden",
    ...N
  }, ke = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "6px 10px",
    borderBottom: `1px solid ${p.border}`,
    background: p.panel,
    fontSize: 12
  }, y = {
    font: "inherit",
    fontSize: 11,
    color: p.text,
    background: "transparent",
    border: `1px solid ${p.border}`,
    borderRadius: 6,
    padding: "2px 8px",
    cursor: "pointer"
  }, P = {
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    color: p.muted,
    border: `1px solid ${p.border}`,
    borderRadius: 999,
    padding: "1px 7px"
  }, z = { color: p.muted, fontSize: 12 };
  return /* @__PURE__ */ v("section", { className: j, style: be, "aria-label": `Canvas: ${B}`, children: [
    /* @__PURE__ */ v("header", { style: ke, children: [
      /* @__PURE__ */ f("strong", { style: { fontSize: 12, flex: "0 1 auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: B }),
      t ? /* @__PURE__ */ f("span", { style: P, children: De(t) }) : null,
      t ? /* @__PURE__ */ v("span", { style: z, children: [
        "rev ",
        Re(t)
      ] }) : null,
      F.length > 1 ? /* @__PURE__ */ v(
        "span",
        {
          style: { ...P, color: p.accent },
          title: F.map((r) => r.displayName || r.userId).join(", "),
          children: [
            F.length,
            " editing"
          ]
        }
      ) : null,
      /* @__PURE__ */ f("span", { style: { flex: 1 } }),
      t && t.kind === "mini-app" && M.length ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => ue((r) => !r), children: "Data access" }) : null,
      /* @__PURE__ */ f(
        "button",
        {
          type: "button",
          style: { ...y, color: C ? p.danger : p.text },
          onClick: () => pe((r) => !r),
          title: "Canvas errors (copy and paste into agent chat)",
          children: ie(C)
        }
      ),
      h && h.dirty.length ? /* @__PURE__ */ v(xe, { children: [
        /* @__PURE__ */ f("span", { style: { ...P, color: p.accent }, children: "unsaved" }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void K(), children: "Save" }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: V, children: "Discard" })
      ] }) : null,
      he ? /* @__PURE__ */ f(
        "span",
        {
          style: { ...P, color: p.accent },
          title: "The file changed on the server. Reload discards your unsaved edits.",
          children: "changed on server"
        }
      ) : null,
      c && t ? c({ prompt: se(t), document: t }) : null,
      !c && o && t ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => o(se(t), t), children: "Edit with AI" }) : null,
      /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void w(), disabled: O, children: O ? "Loading…" : "Reload" }),
      x ? /* @__PURE__ */ f("button", { type: "button", style: y, onClick: x, "aria-label": "Close canvas", children: "✕" }) : null
    ] }),
    ce && M.length ? /* @__PURE__ */ v("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${p.border}`, background: p.panel }, children: [
      /* @__PURE__ */ f("p", { style: { ...z, margin: "0 0 6px" }, children: "This canvas declares access to:" }),
      /* @__PURE__ */ f("ul", { style: { margin: 0, paddingLeft: 16, fontSize: 12, lineHeight: 1.5 }, children: M.map((r) => /* @__PURE__ */ v("li", { children: [
        /* @__PURE__ */ v("strong", { children: [
          r.label,
          ":"
        ] }),
        " ",
        r.values.join(", ")
      ] }, r.key)) })
    ] }) : null,
    fe ? /* @__PURE__ */ v("div", { style: { padding: "8px 10px", borderBottom: `1px solid ${p.border}`, background: p.panel }, children: [
      /* @__PURE__ */ v("div", { style: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }, children: [
        /* @__PURE__ */ f("strong", { style: { fontSize: 12 }, children: ie(C) }),
        /* @__PURE__ */ f("button", { type: "button", style: y, onClick: () => void ye(), disabled: !C, children: "Copy errors" }),
        /* @__PURE__ */ f(
          "button",
          {
            type: "button",
            style: y,
            onClick: () => {
              k.current.clear(), R((r) => r + 1);
            },
            disabled: !C,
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
            color: C ? p.danger : p.muted,
            whiteSpace: "pre-wrap"
          },
          children: C ? k.current.toText() : "No errors in this canvas."
        }
      )
    ] }) : null,
    /* @__PURE__ */ v("div", { style: { flex: 1, minHeight: 0, position: "relative", overflow: "auto" }, children: [
      O && !t ? /* @__PURE__ */ f("p", { style: { padding: 16, ...z }, children: "Loading canvas…" }) : null,
      _ ? /* @__PURE__ */ f("p", { style: { padding: 16, color: p.danger, fontSize: 12 }, role: "alert", children: _ }) : null,
      (t == null ? void 0 : t.kind) === "markdown" ? /* @__PURE__ */ v("div", { style: { padding: 16, fontSize: 13, lineHeight: 1.6 }, children: [
        t.truncated ? /* @__PURE__ */ f("p", { style: { ...z, marginTop: 0 }, children: "Preview truncated — open the file to see all of it." }) : null,
        i ? i(((ee = h == null ? void 0 : h.files.markdown) == null ? void 0 : ee.text) ?? t.content) : /* @__PURE__ */ f("pre", { style: { whiteSpace: "pre-wrap" }, children: ((te = h == null ? void 0 : h.files.markdown) == null ? void 0 : te.text) ?? t.content })
      ] }) : null,
      (t == null ? void 0 : t.kind) === "mini-app" ? /* @__PURE__ */ f(
        "iframe",
        {
          ref: X,
          title: `Canvas: ${B}`,
          sandbox: "allow-scripts",
          srcDoc: ge,
          onLoad: ve,
          style: { width: "100%", height: "100%", border: 0, background: "#fff" }
        }
      ) : null
    ] })
  ] });
}
export {
  Ue as CanvasViewer,
  Be as applyDraftEdit,
  Me as applyEditsToText,
  se as buildCanvasEditPrompt,
  ie as canvasErrorSummary,
  De as canvasKindLabel,
  le as canvasPermissionRows,
  Re as canvasRevision,
  Ee as canvasTitle,
  oe as createCanvasDraft,
  Ke as draftSavePayload,
  Ve as markDraftSaved
};
