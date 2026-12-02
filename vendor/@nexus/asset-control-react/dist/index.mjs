import { jsx as t, jsxs as u, Fragment as E } from "react/jsx-runtime";
import { useState as f, useRef as k, useCallback as P, useEffect as w, useMemo as R } from "react";
import { createAssetMetricsClient as Q, createBrowserSocket as K, groupMetricsByCategory as X, createKeyboardSource as ee, createGamepadSource as te, createBrowserFetch as ne, createAssetSession as ce } from "@nexus/asset-control";
const ae = [
  { id: "auto", label: "Auto" },
  { id: "p2p", label: "P2P only" },
  { id: "proxy", label: "Proxy only" }
], se = [
  { id: "discovering", label: "Discovering routes" },
  { id: "token", label: "Issuing session token" },
  { id: "session", label: "Creating session" },
  { id: "waiting", label: "Waiting for edge heartbeat" },
  { id: "connected", label: "Connected" }
], re = ["discovering", "token", "session", "waiting", "connected"];
function le(e) {
  var n;
  if (e.reachable) return { label: "reachable", className: "is-ok" };
  switch (e.errorKind) {
    case "cert":
      return { label: "certificate error", className: "is-warn" };
    case "timeout":
      return { label: "timeout", className: "is-bad" };
    case "auth":
      return { label: "auth rejected", className: "is-bad" };
    case "http":
      return { label: "HTTP error", className: "is-bad" };
    case "mixed-content":
      return { label: "mixed content", className: "is-bad" };
    case "network":
      return {
        label: (n = e.url) != null && n.startsWith("https://") ? "network or certificate" : "network",
        className: "is-warn"
      };
    default:
      return { label: "unreachable", className: "is-bad" };
  }
}
function ie({ step: e }) {
  const n = re.indexOf(e);
  return /* @__PURE__ */ t("ol", { className: "nac-steps", "aria-live": "polite", children: se.map((c, a) => {
    const l = a < n ? "done" : a === n ? "active" : "pending";
    return /* @__PURE__ */ u("li", { className: `nac-step is-${l}`, children: [
      /* @__PURE__ */ t("span", { className: "nac-step-dot", "aria-hidden": !0 }),
      /* @__PURE__ */ t("span", { className: "nac-step-label", children: c.label })
    ] }, c.id);
  }) });
}
function oe({ session: e, snapshot: n, assetName: c, onOpenUrl: a, onExit: l }) {
  const i = n.phase === "connecting", [m, h] = f(""), b = () => {
    e.setEdgeUrl(m.trim() || null), e.connect();
  };
  return /* @__PURE__ */ t("div", { className: "nac-wizard", children: /* @__PURE__ */ u("div", { className: "nac-wizard-card", children: [
    /* @__PURE__ */ t("h2", { children: c || n.assetId }),
    /* @__PURE__ */ t("p", { className: "nac-muted", children: "Remote control" }),
    n.error ? /* @__PURE__ */ u("div", { className: "nac-error", children: [
      /* @__PURE__ */ t("strong", { children: n.error.code }),
      /* @__PURE__ */ t("span", { children: n.error.message })
    ] }) : null,
    i || n.connectStep !== "idle" ? /* @__PURE__ */ t(ie, { step: n.connectStep }) : null,
    /* @__PURE__ */ u("label", { className: "nac-field", children: [
      /* @__PURE__ */ t("span", { children: "Edge URL (optional — auto-discovered when empty)" }),
      /* @__PURE__ */ t(
        "input",
        {
          type: "url",
          placeholder: "https://anx-asset-robot-01:28480",
          value: m,
          onChange: (s) => h(s.target.value),
          disabled: i
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-routing", children: [
      /* @__PURE__ */ t("span", { className: "nac-muted", children: "Routing" }),
      /* @__PURE__ */ t("div", { className: "nac-segmented", children: ae.map((s) => /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: n.routingMode === s.id ? "is-active" : "",
          onClick: () => e.setRoutingMode(s.id),
          children: s.label
        },
        s.id
      )) })
    ] }),
    n.routes.length ? /* @__PURE__ */ t("ul", { className: "nac-routes nac-routes-scroll", children: n.routes.map((s) => {
      const o = le(s), r = n.routeSettings[s.id] !== !1;
      return /* @__PURE__ */ u("li", { className: o.className, children: [
        /* @__PURE__ */ t("label", { className: "nac-route-toggle", title: "Include this route", children: /* @__PURE__ */ t(
          "input",
          {
            type: "checkbox",
            checked: r,
            onChange: (d) => e.setRouteEnabled(s.id, d.target.checked)
          }
        ) }),
        /* @__PURE__ */ t("span", { className: "nac-route-url", title: s.errorMessage || s.url, children: s.url }),
        /* @__PURE__ */ u("span", { className: "nac-route-meta", children: [
          o.label,
          typeof s.latency == "number" ? ` · ${s.latency}ms` : ""
        ] }),
        a && s.url ? /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => a(String(s.url)), title: "Open to accept the certificate", children: "Open" }) : null
      ] }, s.id);
    }) }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "Discovers the asset node route on connect." }),
    /* @__PURE__ */ u("div", { className: "nac-wizard-actions", children: [
      /* @__PURE__ */ t("button", { type: "button", className: "nac-btn nac-btn-primary", onClick: b, disabled: i, children: i ? "Connecting…" : "Connect" }),
      /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => void e.refreshRoutes(), disabled: i, children: "Refresh routes" }),
      l ? /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: l, children: "Back" }) : null
    ] })
  ] }) });
}
function de(e) {
  const n = k([]), c = k(null), a = P(() => {
    c.current && (clearTimeout(c.current), c.current = null);
    const i = n.current;
    n.current = [], i.length && e.publishEvents(i);
  }, [e]), l = P(
    (i) => {
      i.length && (n.current.push(...i), c.current || (c.current = setTimeout(a, 50)));
    },
    [a]
  );
  return w(() => () => a(), [a]), l;
}
function ue(e) {
  const [n, c] = f({}), a = k(null);
  return w(() => {
    const l = e.getMetricsSocketUrl();
    if (!l) return;
    const i = Q({ url: l, openSocket: K });
    a.current = i, i.connect();
    const m = i.subscribe(() => c(i.getLatest()));
    return () => {
      m(), i.disconnect(), a.current = null;
    };
  }, [e]), {
    latest: n,
    seriesFor: (l) => {
      var i;
      return ((i = a.current) == null ? void 0 : i.getSeries(l)) || [];
    }
  };
}
function me() {
  const [e, n] = f(null);
  return w(() => {
    const c = () => {
      const l = typeof navigator < "u" && typeof navigator.getGamepads == "function" ? navigator.getGamepads() : [], i = Array.from(l).find((m) => m && m.connected);
      if (!i) {
        n(null);
        return;
      }
      n({
        axes: Array.from(i.axes || []),
        buttons: Array.from(i.buttons || []).map((m) => !!m.pressed)
      });
    };
    c();
    const a = setInterval(c, 50);
    return () => clearInterval(a);
  }, []), e;
}
const M = (e, n, c) => Math.max(n, Math.min(c, e));
function he({ session: e, cameras: n, activeCameraId: c, onSelectCamera: a }) {
  const l = k(null), [i, m] = f({ pan: 180, tilt: 0, zoom: 1 }), h = c ? e.getMjpegUrl(c, { fps: 15 }) : null, b = n.find((d) => d.cameraId === c), s = (b == null ? void 0 : b.ptz) || null, o = (d) => {
    const p = {
      pan: M(d.pan ?? i.pan, 0, 360),
      tilt: M(d.tilt ?? i.tilt, -90, 90),
      zoom: M(d.zoom ?? i.zoom, 1, 10)
    };
    m(p), c && e.ptz(c, p);
  }, r = () => {
    var p;
    const d = l.current;
    d && (typeof document < "u" && document.fullscreenElement ? document.exitFullscreen() : (p = d.requestFullscreen) == null || p.call(d));
  };
  return /* @__PURE__ */ u("div", { className: "nac-camera", ref: l, children: [
    h ? /* @__PURE__ */ t("img", { className: "nac-camera-img", src: h, alt: "Asset camera" }) : /* @__PURE__ */ t("div", { className: "nac-camera-empty", children: "No camera" }),
    /* @__PURE__ */ u("div", { className: "nac-camera-controls", children: [
      s != null && s.pan ? /* @__PURE__ */ u(E, { children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ pan: i.pan - 5 }), title: "Pan left", children: "◀" }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ pan: i.pan + 5 }), title: "Pan right", children: "▶" })
      ] }) : null,
      s != null && s.tilt ? /* @__PURE__ */ u(E, { children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ tilt: i.tilt - 5 }), title: "Tilt up", children: "▲" }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ tilt: i.tilt + 5 }), title: "Tilt down", children: "▼" })
      ] }) : null,
      s != null && s.zoom ? /* @__PURE__ */ u(E, { children: [
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ zoom: i.zoom - 0.5 }), title: "Zoom out", children: "−" }),
        /* @__PURE__ */ t("button", { type: "button", onClick: () => o({ zoom: i.zoom + 0.5 }), title: "Zoom in", children: "+" })
      ] }) : null,
      /* @__PURE__ */ t("button", { type: "button", onClick: r, title: "Fullscreen", children: "⛶" })
    ] }),
    n.length > 1 ? /* @__PURE__ */ t("div", { className: "nac-camera-tabs", children: n.map((d) => /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: d.cameraId === c ? "is-active" : "",
        onClick: () => a(d.cameraId),
        children: d.label || d.cameraId
      },
      d.cameraId
    )) }) : null
  ] });
}
function be({
  points: e,
  width: n = 240,
  height: c = 56
}) {
  if (!e || e.length < 2)
    return /* @__PURE__ */ t("div", { className: "nac-spark-empty", children: "No data yet" });
  const a = e.map((s) => s.v), l = Math.min(...a), m = Math.max(...a) - l || 1, h = n / (e.length - 1), b = e.map((s, o) => {
    const r = o * h, d = c - (s.v - l) / m * (c - 4) - 2;
    return `${o === 0 ? "M" : "L"}${r.toFixed(1)},${d.toFixed(1)}`;
  }).join(" ");
  return /* @__PURE__ */ t(
    "svg",
    {
      className: "nac-spark",
      width: n,
      height: c,
      viewBox: `0 0 ${n} ${c}`,
      preserveAspectRatio: "none",
      role: "img",
      "aria-label": "metric time series",
      children: /* @__PURE__ */ t("path", { d: b, fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinejoin: "round" })
    }
  );
}
function U(e) {
  const n = e.split("{")[0].split("@")[0], c = n.split(".");
  return (c[c.length - 1] || n).replace(/[_-]+/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()).trim();
}
function B(e) {
  const n = e.split("{")[0].split("@")[0].toLowerCase();
  return /(_pct|percent|percentage)$/.test(n) ? "%" : /(_a|_amp|_ampere|ampere|amps)$/.test(n) ? "A" : /(_v|_volt|voltage|volts)$/.test(n) ? "V" : /(_w|_watt|power_w|watts)$/.test(n) ? "W" : /(_c|_celsius|temp_c)$/.test(n) ? "°C" : /(_wh|_kwh)$/.test(n) ? "Wh" : /(_ms)$/.test(n) ? "ms" : /(_s|_sec|seconds)$/.test(n) ? "s" : /(_mps|_m_s)$/.test(n) ? "m/s" : "";
}
function L(e) {
  return Number.isFinite(e) ? Math.abs(e) >= 100 ? e.toFixed(0) : Math.abs(e) >= 10 ? e.toFixed(1) : e.toFixed(2) : "—";
}
const pe = {
  control: "Control / drive",
  config: "Config",
  other: "Other"
}, D = ["control", "config", "other"];
function fe({ latest: e, seriesFor: n, onClose: c }) {
  const a = R(() => X(Object.entries(e)), [e]), [l, i] = f(null), [m, h] = f("spark"), b = D.some((s) => a[s].length > 0);
  return /* @__PURE__ */ u("div", { className: "nac-popup nac-popup-metrics", children: [
    /* @__PURE__ */ u("header", { className: "nac-popup-bar", children: [
      /* @__PURE__ */ t("strong", { children: "Metrics" }),
      /* @__PURE__ */ t("span", { className: "nac-spacer" }),
      /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: c, children: "Close" })
    ] }),
    /* @__PURE__ */ t("div", { className: "nac-popup-body", children: b ? D.map(
      (s) => a[s].length ? /* @__PURE__ */ u("div", { className: `nac-metric-group nac-metric-group-${s}`, children: [
        /* @__PURE__ */ t("h5", { children: pe[s] }),
        /* @__PURE__ */ t("ul", { children: a[s].map(([o, r]) => /* @__PURE__ */ u(
          "li",
          {
            className: l === o ? "is-selected" : "",
            onClick: () => i(o),
            title: o,
            children: [
              /* @__PURE__ */ t("span", { className: "nac-metric-label", children: U(o) }),
              /* @__PURE__ */ u("strong", { children: [
                L(r),
                B(o)
              ] })
            ]
          },
          o
        )) })
      ] }, s) : null
    ) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No metrics yet" }) }),
    l ? /* @__PURE__ */ t("div", { className: "nac-viz-overlay", onClick: () => i(null), children: /* @__PURE__ */ u("div", { className: "nac-viz-card", onClick: (s) => s.stopPropagation(), children: [
      /* @__PURE__ */ u("header", { className: "nac-viz-bar", children: [
        /* @__PURE__ */ t("strong", { children: U(l) }),
        /* @__PURE__ */ t("span", { className: "nac-spacer" }),
        /* @__PURE__ */ u("div", { className: "nac-segmented", children: [
          /* @__PURE__ */ t("button", { type: "button", className: m === "spark" ? "is-active" : "", onClick: () => h("spark"), children: "Series" }),
          /* @__PURE__ */ t("button", { type: "button", className: m === "card" ? "is-active" : "", onClick: () => h("card"), children: "Card" })
        ] }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: () => i(null), children: "×" })
      ] }),
      m === "spark" ? /* @__PURE__ */ t(be, { points: n(l) }) : /* @__PURE__ */ u("div", { className: "nac-viz-stat", children: [
        /* @__PURE__ */ u("strong", { children: [
          L(e[l] ?? NaN),
          B(l)
        ] }),
        /* @__PURE__ */ t("span", { className: "nac-muted", children: l })
      ] })
    ] }) }) : null
  ] });
}
function ge({ catalog: e, onInvoke: n, onClose: c }) {
  const a = (e == null ? void 0 : e.actions) || [];
  return /* @__PURE__ */ u("div", { className: "nac-popup nac-popup-actions", children: [
    /* @__PURE__ */ u("header", { className: "nac-popup-bar", children: [
      /* @__PURE__ */ t("strong", { children: "Actions" }),
      /* @__PURE__ */ t("span", { className: "nac-spacer" }),
      /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: c, children: "Close" })
    ] }),
    /* @__PURE__ */ t("div", { className: "nac-popup-body", children: a.length ? /* @__PURE__ */ t("div", { className: "nac-action-grid", children: a.map((l) => /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => n(l.id), children: l.label || l.id }, l.id)) }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No actions" }) })
  ] });
}
const Ne = /battery|soc|charge|current|ampere|amp\b|voltage|volt|(?:energy|battery)[._][a-z0-9._]*power/i, W = /power|current|ampere|amp\b|voltage|volt/i, ve = /soc|charge|battery.*pct/i, ye = /voltage|volt/i, Ce = /(^|[._])(charging|is_charging|charge_state|charge_flag)([._]|$)/i, xe = 0.02, ke = -0.02, Se = 6e4, G = 300;
function _e(e) {
  const n = e.split("{")[0].split("@")[0].toLowerCase();
  return /(_pct|percent|percentage)$/.test(n) ? "%" : /(_a|_amp|_ampere|ampere|amps)$/.test(n) ? " A" : /(_v|_volt|voltage|volts)$/.test(n) ? " V" : /(_w|_watt|power_w|watts)$/.test(n) ? " W" : /(_c|_celsius|temp_c)$/.test(n) ? " °C" : /(_wh|_kwh)$/.test(n) ? " Wh" : "";
}
function we(e) {
  const c = e.split("{")[0].split("@")[0].split(".");
  return c[c.length - 1].replace(/_/g, " ");
}
function Ae(e) {
  return Number.isFinite(e) ? Math.abs(e) >= 100 ? e.toFixed(0) : Math.abs(e) >= 10 ? e.toFixed(1) : e.toFixed(2) : "—";
}
function $e(e) {
  return `hsl(${((1 - Math.max(0, Math.min(1, e))) * 120).toFixed(0)}, 80%, var(--nac-heat-lightness, 66%))`;
}
function Re(e) {
  if (e.length < 2) return null;
  const n = e[0].t, c = e.length;
  let a = 0, l = 0, i = 0, m = 0;
  for (const s of e) {
    const o = (s.t - n) / 6e4;
    a += o, l += s.v, i += o * o, m += o * s.v;
  }
  const h = c * i - a * a;
  if (Math.abs(h) < 1e-12) return null;
  const b = (c * m - a * l) / h;
  return Number.isFinite(b) ? b : null;
}
function Pe(e, n, c, a = Se) {
  if (n == null) return e;
  if (n >= xe) return { state: "charging", deadSince: null };
  if (n <= ke) return { state: "discharging", deadSince: null };
  if (e.state === "idle") return e;
  const l = e.deadSince ?? c;
  return c - l >= a ? { state: "idle", deadSince: null } : { state: e.state, deadSince: l };
}
function Ee({ latest: e }) {
  const n = k({}), c = k([]), a = k({ state: "idle", deadSince: null }), l = Object.entries(e).filter(([s]) => Ne.test(s)).slice(0, 4);
  if (!l.length) return null;
  for (const [s, o] of l) {
    if (!W.test(s) || !Number.isFinite(o)) continue;
    const r = n.current[s] || { min: o, max: o };
    r.min = Math.min(r.min, o), r.max = Math.max(r.max, o), n.current[s] = r;
  }
  const i = l.find(([s]) => ye.test(s));
  if (i && Number.isFinite(i[1])) {
    const s = Date.now(), o = c.current;
    for (o.push({ t: s, v: i[1] }); o.length && s - o[0].t > 6e4; ) o.shift();
    o.length > G && o.splice(0, o.length - G);
  }
  const m = Object.keys(e).find((s) => Ce.test(s)), h = m != null ? e[m] : void 0;
  let b;
  return h != null ? b = h > 0 ? "charging" : "idle" : (a.current = Pe(
    a.current,
    Re(c.current),
    Date.now()
  ), b = a.current.state), /* @__PURE__ */ t("div", { className: "nac-battery", children: l.map(([s, o]) => {
    const r = W.test(s), d = n.current[s], p = d && d.max > d.min ? (o - d.min) / (d.max - d.min) : 0.5, S = r ? $e(p) : void 0, A = ve.test(s);
    return /* @__PURE__ */ u("div", { className: "nac-battery-card", title: s, children: [
      /* @__PURE__ */ t("span", { className: "nac-battery-label", children: we(s) }),
      /* @__PURE__ */ u("strong", { className: "nac-battery-value", style: S ? { color: S } : void 0, children: [
        Ae(o),
        _e(s)
      ] }),
      r ? /* @__PURE__ */ t("span", { className: "nac-battery-bar", children: /* @__PURE__ */ t("span", { style: { width: `${Math.round(p * 100)}%`, background: S } }) }) : null,
      A ? /* @__PURE__ */ t("span", { className: `nac-battery-state is-${b}`, children: b === "charging" ? "⚡ Charging" : b === "discharging" ? "Discharging" : "Idle" }) : null
    ] }, s);
  }) });
}
const O = "xbox_controller", F = 0;
function j(e) {
  return Math.max(-1, Math.min(1, e));
}
function Me(e) {
  return e.map(([n, c]) => ({
    interfaceType: O,
    control: `controller.axis.${n}`,
    value: c,
    padIndex: F,
    source: "desktop"
  }));
}
function J(e, n) {
  return {
    interfaceType: O,
    control: `controller.btn.${e}`,
    value: n ? 1 : 0,
    padIndex: F,
    source: "desktop"
  };
}
function Ie(e) {
  return e.mode === "auto" ? /* @__PURE__ */ t(ze, { catalog: e.catalog ?? null, onEvents: e.onEvents, onInvoke: e.onInvoke, showLabels: e.showLabels ?? !0 }) : /* @__PURE__ */ t(Oe, { onEvents: e.onEvents, externalState: e.externalState ?? null, showLabels: e.showLabels ?? !0 });
}
function Oe({
  onEvents: e,
  externalState: n,
  showLabels: c
}) {
  const [a, l] = f({ x: 0, y: 0 }), [i, m] = f({ x: 0, y: 0 }), [h, b] = f({}), s = k({}), o = P(
    (N) => {
      const _ = N.filter(([x, $]) => Math.abs((s.current[x] ?? 0) - $) > 0.02);
      if (_.length) {
        for (const [x, $] of _) s.current[x] = $;
        e(Me(_));
      }
    },
    [e]
  ), r = (N) => {
    l(N), o([
      [0, N.x],
      [1, N.y]
    ]);
  }, d = (N) => {
    m(N), o([
      [2, N.x],
      [3, N.y]
    ]);
  }, p = (N, _) => {
    b((x) => ({ ...x, [N]: _ })), e([J(N, _)]);
  }, S = n ? { x: n.axes[0] ?? 0, y: n.axes[1] ?? 0 } : a, A = n ? { x: n.axes[2] ?? 0, y: n.axes[3] ?? 0 } : i, y = (N) => n ? !!n.buttons[N] : !!h[N];
  return /* @__PURE__ */ u("div", { className: "nac-ctl", children: [
    /* @__PURE__ */ u("div", { className: "nac-ctl-top-left", children: [
      /* @__PURE__ */ t(v, { index: 4, label: "LB", down: y(4), onPress: p, showLabels: c }),
      /* @__PURE__ */ t(v, { index: 5, label: "RB", down: y(5), onPress: p, showLabels: c })
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-ctl-top-right", children: [
      /* @__PURE__ */ t(v, { index: 6, label: "LT", down: y(6), onPress: p, showLabels: c }),
      /* @__PURE__ */ t(v, { index: 7, label: "RT", down: y(7), onPress: p, showLabels: c })
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-ctl-left", children: [
      /* @__PURE__ */ t(Fe, { onPress: p, isDown: y, showLabels: c }),
      /* @__PURE__ */ t(V, { value: S, onChange: r, label: c ? "Move" : void 0 })
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-ctl-right", children: [
      /* @__PURE__ */ u("div", { className: "nac-ctl-face", children: [
        /* @__PURE__ */ t(v, { index: 3, label: "Y", down: y(3), onPress: p, showLabels: c, className: "is-y" }),
        /* @__PURE__ */ u("div", { className: "nac-ctl-face-row", children: [
          /* @__PURE__ */ t(v, { index: 2, label: "X", down: y(2), onPress: p, showLabels: c, className: "is-x" }),
          /* @__PURE__ */ t(v, { index: 1, label: "B", down: y(1), onPress: p, showLabels: c, className: "is-b" })
        ] }),
        /* @__PURE__ */ t(v, { index: 0, label: "A", down: y(0), onPress: p, showLabels: c, className: "is-a" })
      ] }),
      /* @__PURE__ */ t(V, { value: A, onChange: d, label: c ? "Camera" : void 0 })
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-ctl-center", children: [
      /* @__PURE__ */ t(v, { index: 8, label: "Back", down: y(8), onPress: p, showLabels: c }),
      /* @__PURE__ */ t(v, { index: 9, label: "Start", down: y(9), onPress: p, showLabels: c })
    ] })
  ] });
}
function V({
  value: e,
  onChange: n,
  label: c
}) {
  const a = k(null), l = k(!1), i = (m) => {
    var o;
    const h = (o = a.current) == null ? void 0 : o.getBoundingClientRect();
    if (!h) return;
    const b = j((m.clientX - h.left) / h.width * 2 - 1), s = j(-((m.clientY - h.top) / h.height * 2 - 1));
    n({ x: b, y: s });
  };
  return /* @__PURE__ */ u(
    "div",
    {
      className: "nac-ctl-stick",
      ref: a,
      onPointerDown: (m) => {
        l.current = !0, m.currentTarget.setPointerCapture(m.pointerId), i(m);
      },
      onPointerMove: (m) => {
        l.current && i(m);
      },
      onPointerUp: (m) => {
        l.current = !1;
        try {
          m.currentTarget.releasePointerCapture(m.pointerId);
        } catch {
        }
        n({ x: 0, y: 0 });
      },
      onPointerCancel: () => {
        l.current = !1, n({ x: 0, y: 0 });
      },
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            className: "nac-ctl-stick-knob",
            style: { transform: `translate(${e.x * 34}px, ${-e.y * 34}px)` }
          }
        ),
        c ? /* @__PURE__ */ t("span", { className: "nac-ctl-label", children: c }) : null
      ]
    }
  );
}
function Fe({
  onPress: e,
  isDown: n,
  showLabels: c
}) {
  return /* @__PURE__ */ u("div", { className: "nac-ctl-dpad", children: [
    /* @__PURE__ */ t(v, { index: 12, label: "▲", down: n(12), onPress: e, showLabels: c, className: "is-dpad is-up" }),
    /* @__PURE__ */ t(v, { index: 14, label: "◀", down: n(14), onPress: e, showLabels: c, className: "is-dpad is-left" }),
    /* @__PURE__ */ t(v, { index: 15, label: "▶", down: n(15), onPress: e, showLabels: c, className: "is-dpad is-right" }),
    /* @__PURE__ */ t(v, { index: 13, label: "▼", down: n(13), onPress: e, showLabels: c, className: "is-dpad is-down" })
  ] });
}
function v({
  index: e,
  label: n,
  down: c,
  onPress: a,
  showLabels: l,
  className: i = ""
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      type: "button",
      className: `nac-ctl-btn ${i} ${c ? "is-pressed" : ""}`,
      onPointerDown: (m) => {
        m.currentTarget.setPointerCapture(m.pointerId), a(e, !0);
      },
      onPointerUp: () => a(e, !1),
      onPointerCancel: () => a(e, !1),
      onPointerLeave: () => a(e, !1),
      title: n,
      children: l ? n : ""
    }
  );
}
function Te(e) {
  if (!e) return [];
  const n = e.controllerMappings, a = (Array.isArray(n.virtualControllers) ? n.virtualControllers : [])[0];
  if (a) {
    const b = [], s = Array.isArray(a.axes) ? a.axes : [];
    for (const r of s.slice(0, 4)) {
      const d = Number(r.id);
      Number.isFinite(d) && b.push({
        key: `axis:${d}`,
        label: String(r.label || r.actionKey || `Axis ${d}`),
        kind: "axis",
        axisIndex: d
      });
    }
    const o = Array.isArray(a.buttons) ? a.buttons : [];
    for (const r of o.slice(0, 8)) {
      const d = Number(r.id);
      Number.isFinite(d) && b.push({
        key: `btn:${d}`,
        label: String(r.label || r.actionKey || `Button ${d}`),
        kind: "button",
        buttonIndex: d
      });
    }
    if (b.length) return b;
  }
  const l = e.operationModes || [], i = l.find((b) => b.id === e.defaultModeId) || l[0], m = (i == null ? void 0 : i.actions) || {}, h = [];
  for (const [b, s] of Object.entries(m)) {
    if (h.length >= 12) break;
    h.push({
      key: `action:${b}`,
      label: s.label || b,
      kind: s.kind === "axis" ? "axis" : "button"
    });
  }
  return h.length ? h : (e.actions || []).slice(0, 12).map((b) => ({
    key: `action:${b.id}`,
    label: b.label || b.id,
    kind: "button"
  }));
}
function ze({
  catalog: e,
  onEvents: n,
  onInvoke: c,
  showLabels: a
}) {
  const l = Te(e), [i, m] = f({}), [h, b] = f({}), s = (r, d) => {
    m((p) => ({ ...p, [r.key]: d })), r.buttonIndex != null ? n([J(r.buttonIndex, d)]) : r.key.startsWith("action:") && d && (c == null || c(r.key.slice(7)));
  }, o = (r, d) => {
    b((p) => ({ ...p, [r.key]: d })), r.axisIndex != null ? n([{ interfaceType: O, control: `controller.axis.${r.axisIndex}`, value: d, padIndex: F, source: "desktop" }]) : r.key.startsWith("action:") && (c == null || c(r.key.slice(7), d));
  };
  return l.length ? /* @__PURE__ */ t("div", { className: "nac-ctl nac-ctl-auto", children: l.map(
    (r) => r.kind === "axis" ? /* @__PURE__ */ u("label", { className: "nac-ctl-auto-axis", children: [
      a ? /* @__PURE__ */ t("span", { className: "nac-ctl-label", children: r.label }) : null,
      /* @__PURE__ */ t(
        "input",
        {
          type: "range",
          min: -1,
          max: 1,
          step: 0.05,
          value: h[r.key] ?? 0,
          onChange: (d) => o(r, Number(d.target.value))
        }
      )
    ] }, r.key) : /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: `nac-ctl-btn nac-ctl-auto-btn ${i[r.key] ? "is-pressed" : ""}`,
        onPointerDown: () => s(r, !0),
        onPointerUp: () => s(r, !1),
        onPointerCancel: () => s(r, !1),
        onPointerLeave: () => s(r, !1),
        children: a ? r.label : ""
      },
      r.key
    )
  ) }) : /* @__PURE__ */ t("div", { className: "nac-ctl nac-ctl-auto-empty nac-muted", children: "No controller-mapped actions" });
}
const Ue = [
  { id: "connection", label: "Connection" },
  { id: "scene", label: "Scene room" },
  { id: "agents", label: "Agents" },
  { id: "controls", label: "Custom controls" }
], Be = [
  { id: "auto", label: "Auto" },
  { id: "p2p", label: "P2P only" },
  { id: "proxy", label: "Proxy only" }
];
function Le(e) {
  var n;
  if (e.reachable) return { label: "reachable", className: "is-ok" };
  switch (e.errorKind) {
    case "cert":
      return { label: "certificate error", className: "is-warn" };
    case "timeout":
      return { label: "timeout", className: "is-bad" };
    case "auth":
      return { label: "auth rejected", className: "is-bad" };
    case "http":
      return { label: "HTTP error", className: "is-bad" };
    case "mixed-content":
      return { label: "mixed content", className: "is-bad" };
    case "network":
      return {
        label: (n = e.url) != null && n.startsWith("https://") ? "network or certificate" : "network",
        className: "is-warn"
      };
    default:
      return { label: "unreachable", className: "is-bad" };
  }
}
function De({ session: e, snapshot: n, certTrust: c, onOpenUrl: a, onClose: l }) {
  const [i, m] = f("connection");
  return /* @__PURE__ */ u("div", { className: "nac-settings", children: [
    /* @__PURE__ */ u("header", { className: "nac-settings-bar", children: [
      /* @__PURE__ */ t("strong", { children: "Settings" }),
      /* @__PURE__ */ t("span", { className: "nac-spacer" }),
      /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: l, children: "Close" })
    ] }),
    /* @__PURE__ */ u("div", { className: "nac-settings-body", children: [
      /* @__PURE__ */ t("nav", { className: "nac-settings-nav", children: Ue.map((h) => /* @__PURE__ */ t(
        "button",
        {
          type: "button",
          className: `nac-settings-nav-item ${i === h.id ? "is-active" : ""}`,
          onClick: () => m(h.id),
          children: h.label
        },
        h.id
      )) }),
      /* @__PURE__ */ t("div", { className: "nac-settings-content", children: i === "connection" ? /* @__PURE__ */ t(We, { session: e, snapshot: n, certTrust: c, onOpenUrl: a }) : i === "scene" ? /* @__PURE__ */ t(
        I,
        {
          title: "Scene room",
          body: "Solo session by default. Joining a cluster room and loading a cluster into the 3D scene lands with the scene-tools package."
        }
      ) : i === "agents" ? /* @__PURE__ */ t(
        I,
        {
          title: "Agents",
          body: "Invite an agent or people into the 3D scene. Uses the existing room scene-invite rail."
        }
      ) : /* @__PURE__ */ t(
        I,
        {
          title: "Custom controls",
          body: "Per-blueprint custom buttons mapped to actions, remembered on this device. Sketched for a later phase."
        }
      ) })
    ] })
  ] });
}
function We({
  session: e,
  snapshot: n,
  certTrust: c,
  onOpenUrl: a
}) {
  const [l, i] = f([]), [m, h] = f(!1), b = P(async () => {
    if (c)
      try {
        i(await c.list());
      } catch {
        i([]);
      }
  }, [c]);
  w(() => {
    b();
  }, [b]);
  const s = async (r) => {
    h(!0);
    try {
      e.setEdgeUrl(r), await e.reconnect();
    } finally {
      h(!1);
    }
  }, o = async (r) => {
    if (c) {
      h(!0);
      try {
        await c.revoke(r.host, r.fingerprint), await b();
      } finally {
        h(!1);
      }
    }
  };
  return /* @__PURE__ */ u("div", { className: "nac-settings-section", children: [
    /* @__PURE__ */ t("h3", { children: "Connection" }),
    /* @__PURE__ */ t("h4", { children: "Routing" }),
    /* @__PURE__ */ t("div", { className: "nac-segmented", children: Be.map((r) => /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        className: n.routingMode === r.id ? "is-active" : "",
        onClick: () => e.setRoutingMode(r.id),
        children: r.label
      },
      r.id
    )) }),
    /* @__PURE__ */ t("h4", { children: "Routes" }),
    n.routes.length ? /* @__PURE__ */ t("ul", { className: "nac-routes", children: n.routes.map((r) => {
      const d = Le(r), p = n.routeSettings[r.id] !== !1;
      return /* @__PURE__ */ u("li", { className: d.className, children: [
        /* @__PURE__ */ t("label", { className: "nac-route-toggle", title: "Include this route", children: /* @__PURE__ */ t(
          "input",
          {
            type: "checkbox",
            checked: p,
            onChange: (S) => e.setRouteEnabled(r.id, S.target.checked)
          }
        ) }),
        /* @__PURE__ */ t("span", { className: "nac-route-url", title: r.errorMessage || r.url, children: r.url }),
        /* @__PURE__ */ u("span", { className: "nac-route-meta", children: [
          d.label,
          typeof r.latency == "number" ? ` · ${r.latency}ms` : ""
        ] }),
        a && r.url ? /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => a(String(r.url)), title: "Open to accept the certificate", children: "Open" }) : null,
        /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", disabled: m, onClick: () => void s(String(r.url)), children: "Use" })
      ] }, r.id);
    }) }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No routes discovered yet. Connect first, or set an edge URL in the connect step." }),
    /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => void e.refreshRoutes(), children: "Refresh routes" }),
    /* @__PURE__ */ t("h4", { children: "Certificate trust" }),
    c ? l.length ? /* @__PURE__ */ t("ul", { className: "nac-routes", children: l.map((r) => /* @__PURE__ */ u("li", { children: [
      /* @__PURE__ */ t("span", { className: "nac-route-url", title: r.fingerprint, children: r.host }),
      /* @__PURE__ */ t("span", { className: "nac-route-meta", children: r.subject || r.issuer || r.fingerprint.slice(0, 16) }),
      /* @__PURE__ */ t("button", { type: "button", className: "nac-btn nac-btn-danger", disabled: m, onClick: () => void o(r), children: "Revoke" })
    ] }, `${r.host}|${r.fingerprint}`)) }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No pinned certificates. A self-signed edge raises the desktop trust prompt on first connect; accept it there to pin the exact fingerprint. If a route shows a certificate error, use “Open” to accept it in the browser, then refresh." }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "Certificate trust is handled by the host. On desktop, accept the trust prompt on first connect; on web/RN, install the region CA." }),
    /* @__PURE__ */ t("h4", { children: "Transport" }),
    /* @__PURE__ */ t("p", { className: "nac-muted", children: "WebSocket (control + metrics). WebRTC/P2P preference lands with the route picker." })
  ] });
}
function I({ title: e, body: n }) {
  return /* @__PURE__ */ u("div", { className: "nac-settings-section", children: [
    /* @__PURE__ */ t("h3", { children: e }),
    /* @__PURE__ */ t("p", { className: "nac-muted", children: n })
  ] });
}
function Ge({ session: e, snapshot: n, assetName: c, layout: a, certTrust: l, onOpenUrl: i, onExit: m }) {
  const h = de(e), b = ue(e), s = me(), [o, r] = f(null), [d, p] = f([]), [S, A] = f(""), [y, N] = f(!1), [_, x] = f(null), [$, Y] = f("xbox"), [T, q] = f(!0), Z = () => {
    var g, C;
    typeof document > "u" || (document.fullscreenElement ? document.exitFullscreen() : (C = (g = document.documentElement).requestFullscreen) == null || C.call(g));
  };
  return w(() => {
    let g = !1;
    return e.getCatalog().then((C) => {
      g || r(C);
    }), e.getCameras().then((C) => {
      var z;
      g || (p(C), A(((z = C[0]) == null ? void 0 : z.cameraId) || ""));
    }), () => {
      g = !0;
    };
  }, [e]), w(() => {
    const g = ee({ onEvent: (C) => h([C]) });
    return g.start(), () => g.stop();
  }, [h]), w(() => {
    const g = te({ onEvent: (C) => h([C]) });
    return g.start(), () => g.stop();
  }, [h]), /* @__PURE__ */ u("div", { className: `nac-control nac-layout-${a || "auto"}`, children: [
    /* @__PURE__ */ u("div", { className: "nac-stage", children: [
      /* @__PURE__ */ t(
        he,
        {
          session: e,
          cameras: d,
          activeCameraId: S,
          onSelectCamera: A
        }
      ),
      /* @__PURE__ */ u("header", { className: "nac-hud-top", children: [
        /* @__PURE__ */ t("span", { className: `nac-mode ${n.mode === "control" ? "is-control" : "is-view"}`, children: n.mode === "control" ? "Control" : "View" }),
        /* @__PURE__ */ t("strong", { className: "nac-title", children: c || n.assetId }),
        /* @__PURE__ */ t("span", { className: "nac-session", children: n.sessionId ? n.sessionId.slice(0, 8) : "—" }),
        /* @__PURE__ */ t("span", { className: "nac-spacer" }),
        m ? /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: m, children: "Back" }) : null,
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: () => x("metrics"), children: "Metrics" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: () => x("actions"), children: "Actions" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", title: "Settings", "aria-label": "Settings", onClick: () => N(!0), children: "⚙" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", title: "Fullscreen", "aria-label": "Fullscreen", onClick: Z, children: "⛶" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn", onClick: () => void e.reconnect(), children: "Reconnect" }),
        /* @__PURE__ */ t("button", { type: "button", className: "nac-hud-btn nac-hud-btn-danger", onClick: () => void e.disconnect(), children: "Disconnect" })
      ] }),
      n.banner ? /* @__PURE__ */ t("div", { className: "nac-banner", children: n.banner }) : null,
      /* @__PURE__ */ t(Ee, { latest: b.latest }),
      /* @__PURE__ */ u("div", { className: "nac-ctl-toolbar", children: [
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: "nac-hud-btn",
            onClick: () => Y((g) => g === "xbox" ? "auto" : "xbox"),
            title: "Switch controller layout",
            children: $ === "xbox" ? "Xbox pad" : "Auto pad"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            className: `nac-hud-btn ${T ? "is-active" : ""}`,
            onClick: () => q((g) => !g),
            title: "Toggle action labels",
            children: "Labels"
          }
        )
      ] }),
      /* @__PURE__ */ t(
        Ie,
        {
          onEvents: h,
          mode: $,
          catalog: o,
          onInvoke: (g, C) => void e.invoke(g, C),
          externalState: s,
          showLabels: T
        }
      )
    ] }),
    _ === "metrics" ? /* @__PURE__ */ t(fe, { latest: b.latest, seriesFor: b.seriesFor, onClose: () => x(null) }) : null,
    _ === "actions" ? /* @__PURE__ */ t(ge, { catalog: o, onInvoke: (g) => void e.invoke(g), onClose: () => x(null) }) : null,
    y ? /* @__PURE__ */ t(
      De,
      {
        session: e,
        snapshot: n,
        certTrust: l,
        onOpenUrl: i,
        onClose: () => N(!1)
      }
    ) : null
  ] });
}
function Xe(e) {
  const n = R(() => e.fetchJson || ne(), [e.fetchJson]), c = R(() => e.openSocket || K, [e.openSocket]), a = R(
    () => ce({
      assetId: e.assetId,
      sendCommand: e.sendCommand,
      fetchJson: n,
      openSocket: c,
      edgeUrl: e.edgeUrl
    }),
    [e.assetId, e.sendCommand, n, c, e.edgeUrl]
  ), [l, i] = f(a.getSnapshot());
  return w(() => a.subscribe(i), [a]), w(() => {
    a.resume();
  }, [a]), /* @__PURE__ */ t("div", { className: "nac-root", "data-nac-theme": e.theme, children: l.phase === "live" ? /* @__PURE__ */ t(
    Ge,
    {
      session: a,
      snapshot: l,
      assetName: e.assetName,
      layout: e.layout,
      certTrust: e.certTrust,
      onOpenUrl: e.onOpenUrl,
      onExit: e.onExit
    }
  ) : /* @__PURE__ */ t(
    oe,
    {
      session: a,
      snapshot: l,
      assetName: e.assetName,
      onOpenUrl: e.onOpenUrl,
      onExit: e.onExit
    }
  ) });
}
const je = {
  control: "Control / drive",
  config: "Config",
  other: "Other"
}, H = ["control", "config", "other"];
function Je({ latest: e }) {
  const n = R(() => X(Object.entries(e)), [e]), c = H.some((a) => n[a].length > 0);
  return /* @__PURE__ */ u("div", { className: "nac-metrics", children: [
    /* @__PURE__ */ t("h4", { children: "Live metrics" }),
    c ? H.map(
      (a) => n[a].length ? /* @__PURE__ */ u("div", { className: `nac-metric-group nac-metric-group-${a}`, children: [
        /* @__PURE__ */ t("h5", { children: je[a] }),
        /* @__PURE__ */ t("ul", { children: n[a].slice(0, 12).map(([l, i]) => /* @__PURE__ */ u("li", { children: [
          /* @__PURE__ */ t("span", { className: "nac-metric-key", title: l, children: l }),
          /* @__PURE__ */ t("strong", { children: Number.isFinite(i) ? i.toFixed(2) : "—" })
        ] }, l)) })
      ] }, a) : null
    ) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No metrics yet" })
  ] });
}
function Ye({ catalog: e, onInvoke: n }) {
  const c = (e == null ? void 0 : e.actions) || [];
  return /* @__PURE__ */ u("div", { className: "nac-actions", children: [
    /* @__PURE__ */ t("h4", { children: "Actions" }),
    c.length ? /* @__PURE__ */ t("div", { className: "nac-action-grid", children: c.map((a) => /* @__PURE__ */ t("button", { type: "button", className: "nac-btn", onClick: () => n(a.id), children: a.label || a.id }, a.id)) }) : /* @__PURE__ */ t("p", { className: "nac-muted", children: "No actions" })
  ] });
}
export {
  ge as ActionsPopup,
  Ee as BatteryWidget,
  he as CameraWidget,
  oe as ConnectWizard,
  Ge as ControlScreen,
  fe as MetricsPopup,
  Je as MetricsWidget,
  Ye as OperatorActions,
  Xe as RemoteControlApp,
  De as SettingsWizard,
  be as Sparkline,
  Ie as VirtualControllerPad,
  ue as useAssetMetrics,
  de as useControlSender,
  me as useGamepadState
};
//# sourceMappingURL=index.mjs.map
