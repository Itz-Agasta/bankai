// http-url:https://framerusercontent.com/modules/KdES5698Mau6BFnMgHG6/opEFvrDvZIOtvsPULA47/ChannelFlow.js
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "unframer";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
var ICONS = { email: { rects: [[3, 5, 18, 14, 3]], paths: ["M4 7l8 6 8-6"] }, chat: { rects: [], paths: ["M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"] }, sheet: { rects: [[4, 3, 16, 18, 3]], paths: ["M4 9h16M4 15h16M10 3v18"] }, form: { rects: [[4, 3, 16, 18, 3]], paths: ["M8 8h8M8 12h8M8 16h5"] } };
var MARK = '<circle cx="12" cy="4.5" r="2.5"/><path d="m10.2 6.3-3.9 3.9"/><circle cx="4.5" cy="12" r="2.5"/><path d="M7 12h10"/><circle cx="19.5" cy="12" r="2.5"/><path d="m13.8 17.7 3.9-3.9"/><circle cx="12" cy="19.5" r="2.5"/>';
var FONT = '"Inter", sans-serif';
var GAP = "        ";
var NARROW = 760;
var CHIP_MS = 2600;
var HALO_SCALE = 1.45;
var OUT_MS = 280;
var IN_MS = 520;
var PAD = 64;
function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function curveLut(p0, p1, p2, p3) {
  const at = (t) => {
    const u = 1 - t;
    const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
  };
  const tangent = (t) => {
    const u = 1 - t;
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    return Math.atan2(dy, dx);
  };
  const steps = 800;
  const pts = [];
  const dist = [0];
  for (let i = 0; i <= steps; i++) {
    pts.push(at(i / steps));
    if (i) dist.push(dist[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const len = dist[steps];
  const lut = new Float32Array(Math.ceil(len + 2) * 3);
  let j = 0;
  for (let k = 0; k <= len + 1; k++) {
    const target = Math.min(k, len);
    while (j < steps - 1 && dist[j + 1] < target) j++;
    const seg = dist[j + 1] - dist[j] || 1;
    const f = Math.min(1, Math.max(0, (target - dist[j]) / seg));
    const t = (j + f) / steps;
    const p = at(t);
    lut[k * 3] = p[0];
    lut[k * 3 + 1] = p[1];
    lut[k * 3 + 2] = tangent(t);
  }
  return { len, lut };
}
function fill(unit, len) {
  const unitWidth = unit.reduce((a, g) => a + g.width, 0) || 1;
  const glyphs = [];
  let total = 0;
  while (total < len + unitWidth) {
    glyphs.push(...unit);
    total += unitWidth;
  }
  return { glyphs, unit: unitWidth };
}
function ChannelFlow(props) {
  const { streams = DEFAULT_STREAMS, output = DEFAULT_OUTPUT, chips = DEFAULT_CHIPS, beforeLabel = "Before Metrivo", afterLabel = "With Metrivo", nodeBottom = 150, speed = 52, lineColor = "#CFEEDD", textColor = "#A8C7B6", accent = "#8FD3AE", labelColor = "#93A399", nodeColor = "#8FD3AE", logo, markColor = "#10372A", chipTextColor = "#10372A", beforeColor = "#FF6A5C", style } = props;
  const isStatic = useIsStaticRenderer();
  const ref = useRef(null);
  const canvasRef = useRef(null);
  const resolve = (host, color) => {
    const probe = document.createElement("span");
    probe.style.color = color;
    host.appendChild(probe);
    const resolved = getComputedStyle(probe).color;
    host.removeChild(probe);
    return resolved || color;
  };
  const [markRgb, setMarkRgb] = useState(markColor.startsWith("var(") ? "#10372A" : markColor);
  const [colors, setColors] = useState({ line: lineColor, text: textColor, accent, label: labelColor });
  useLayoutEffect(() => {
    const host = ref.current;
    if (!host || typeof window === "undefined") return;
    setMarkRgb(resolve(host, markColor));
    setColors({ line: resolve(host, lineColor), text: resolve(host, textColor), accent: resolve(host, accent), label: resolve(host, labelColor) });
  }, [markColor, lineColor, textColor, accent, labelColor]);
  const logoSrc = useMemo(() => logo?.src || `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${markRgb}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${MARK}</svg>`)}`, [logo?.src, markRgb]);
  const outText = output.replace(/\s+/g, " ").trim() + " ";
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [fontsReady, setFontsReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [shown, setShown] = useState(false);
  const animate = !isStatic && !reduced;
  useEffect(() => {
    setReduced(prefersReduced());
    if (typeof document === "undefined" || !document.fonts) return setFontsReady(true);
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSize((s) => s.w === el.offsetWidth && s.h === el.offsetHeight ? s : { w: el.offsetWidth, h: el.offsetHeight });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const chipList = useMemo(() => chips.split("\n").map((s) => s.trim()).filter(Boolean), [chips]);
  const { w, h } = size;
  const narrow = w > 0 && w < NARROW;
  const fontSize = narrow ? 12 : 15;
  const inset = narrow ? 20 : 48;
  const cx = w / 2;
  const ny = h - nodeBottom;
  const diameter = narrow ? 60 : 76;
  const half = diameter / 2;
  const used = useMemo(() => narrow ? streams.slice(0, 3) : streams, [streams, narrow]);
  const spacing = narrow ? 74 : 92;
  const iconSize = narrow ? 15 : 18;
  const scene = useMemo(() => {
    if (!w || !h || typeof document === "undefined") return null;
    const ctx = document.createElement("canvas").getContext("2d");
    if (ctx) ctx.font = `500 ${fontSize}px ${FONT}`;
    const width = (c) => (ctx ? ctx.measureText(c).width : fontSize * 0.55) || 4;
    const streamsIn = used.map((s, i) => {
      const y0 = ny - spacing * (used.length - 1) / 2 + i * spacing - (narrow ? 30 : 10);
      const sx = narrow ? -10 : inset;
      const ex = cx - half;
      const pts = [[sx, y0], [sx + (ex - sx) * 0.55, y0], [sx + (ex - sx) * 0.62, ny], [ex, ny]];
      const unit = [];
      for (const msg of s.messages.split("\n").map((m) => m.trim()).filter(Boolean)) {
        unit.push({ icon: s.channel, width: iconSize + 10 });
        for (const c of msg + GAP) unit.push({ char: c, width: width(c) });
      }
      const { len, lut } = curveLut(...pts);
      return { y0, sx, pts, label: s.label, run: { ...fill(unit, len), len, lut } };
    });
    const outStart = cx + half;
    const span = w + 40 - outStart;
    const rise = Math.min(52, span * 0.085);
    const outPts = [[outStart, ny], [outStart + span * 0.45, ny], [outStart + span * 0.6, ny - rise * 0.45], [w + 40, ny - rise]];
    const out = curveLut(...outPts);
    const outRun = { ...fill([...outText].map((c) => ({ char: c, width: width(c) })), out.len), len: out.len, lut: out.lut };
    return { streamsIn, outPts, outRun };
  }, [w, h, narrow, fontSize, ny, cx, half, inset, spacing, used, outText, iconSize, fontsReady]);
  const outPhase = useRef(0);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!scene || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1);
    const cw = w + PAD * 2, ch = h + PAD * 2;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    const font = `500 ${fontSize}px ${FONT}`;
    const icons = Object.fromEntries(Object.keys(ICONS).map((k) => [k, ICONS[k].paths.map((d) => new Path2D(d))]));
    const curve = (p) => {
      ctx.beginPath();
      ctx.moveTo(p[0][0], p[0][1]);
      ctx.bezierCurveTo(p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1]);
    };
    const roundRect = (x, y, rw, rh, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + rw, y, x + rw, y + rh, r);
      ctx.arcTo(x + rw, y + rh, x, y + rh, r);
      ctx.arcTo(x, y + rh, x, y, r);
      ctx.arcTo(x, y, x + rw, y, r);
      ctx.closePath();
    };
    const placeAt = (lut, mid) => {
      const last2 = lut.length / 3 - 2;
      const k = Math.max(0, Math.min(last2, Math.floor(mid)));
      const f = Math.max(0, Math.min(1, mid - k));
      const i = k * 3;
      const x = lut[i] + (lut[i + 3] - lut[i]) * f;
      const y = lut[i + 1] + (lut[i + 4] - lut[i + 1]) * f;
      const a = lut[i + 2] + (lut[i + 5] - lut[i + 2]) * f;
      const c = Math.cos(a) * dpr, s = Math.sin(a) * dpr;
      ctx.setTransform(c, s, -s, c, (x + PAD) * dpr, (y + PAD) * dpr);
    };
    const base = () => ctx.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
    const phases = scene.streamsIn.map((_, i) => i * 137);
    const draw = (dt) => {
      const v = speed * (narrow ? 0.8 : 1);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      base();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = colors.line;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.24;
      for (const s of scene.streamsIn) {
        curve(s.pts);
        ctx.stroke();
      }
      if (!narrow) {
        ctx.font = `500 12px ${FONT}`;
        ctx.textAlign = "left";
        for (const s of scene.streamsIn) {
          ctx.globalAlpha = 1;
          ctx.fillStyle = colors.label;
          ctx.fillText(s.label, s.sx, s.y0 - 16);
          ctx.globalAlpha = 0.6;
          ctx.fillStyle = colors.line;
          ctx.beginPath();
          ctx.arc(s.sx, s.y0, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 2;
      curve(scene.outPts);
      ctx.stroke();
      ctx.font = font;
      ctx.textAlign = "center";
      scene.streamsIn.forEach(({ run: run2 }, r) => {
        phases[r] = (phases[r] + v * dt) % run2.unit;
        let pos2 = run2.len + phases[r];
        for (let i = run2.glyphs.length - 1; i >= 0; i--) {
          const g = run2.glyphs[i];
          pos2 -= g.width;
          const mid = pos2 + g.width / 2;
          if (mid < 0 || mid > run2.len) continue;
          const fade = narrow ? Math.max(0, Math.min(1, (run2.len - mid - 14) / 50)) * Math.min(1, mid / 24) : Math.max(0, Math.min(1, (run2.len - mid - 60) / 180)) * Math.min(1, mid / 60);
          if (fade <= 0) continue;
          ctx.globalAlpha = 0.9 * fade;
          placeAt(run2.lut, mid);
          if (g.icon) {
            const s = iconSize;
            roundRect(-s / 2, -s / 2, s, s, 5);
            ctx.fillStyle = colors.accent;
            const alpha = ctx.globalAlpha;
            ctx.globalAlpha = alpha * 0.12;
            ctx.fill();
            ctx.globalAlpha = alpha * 0.4;
            ctx.strokeStyle = colors.accent;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.globalAlpha = alpha;
            ctx.transform(s * 0.66 / 24, 0, 0, s * 0.66 / 24, -s * 0.33, -s * 0.33);
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 2.2;
            for (const [x, y, rw, rh, rr] of ICONS[g.icon].rects) {
              roundRect(x, y, rw, rh, rr);
              ctx.stroke();
            }
            for (const p of icons[g.icon]) ctx.stroke(p);
          } else if (g.char && g.char !== " ") {
            ctx.fillStyle = colors.text;
            ctx.fillText(g.char, 0, narrow ? 4 : 5);
          }
        }
      });
      const run = scene.outRun;
      outPhase.current = (outPhase.current + v * dt) % run.unit;
      let pos = outPhase.current - run.unit;
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors.text;
      for (const g of run.glyphs) {
        const mid = pos + g.width / 2;
        pos += g.width;
        if (mid < 0 || mid > run.len || !g.char || g.char === " ") continue;
        placeAt(run.lut, mid);
        ctx.fillText(g.char, 0, narrow ? -10 : -12);
      }
      base();
    };
    let frame = 0;
    let last = performance.now();
    let onScreen = true;
    draw(0);
    const reveal = requestAnimationFrame(() => setShown(true));
    if (!animate) return () => cancelAnimationFrame(reveal);
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      if (onScreen) draw(dt);
      frame = requestAnimationFrame(tick);
    };
    let idle = 0;
    let wait = 0;
    const begin = () => {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const whenIdle = () => {
      const ric = window.requestIdleCallback;
      if (ric) idle = ric(begin, { timeout: 2500 });
      else wait = window.setTimeout(begin, 1200);
    };
    const onLoad = () => whenIdle();
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", onLoad, { once: true });
    const observer = typeof IntersectionObserver !== "undefined" && ref.current ? new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      last = performance.now();
    }) : null;
    if (observer && ref.current) observer.observe(ref.current);
    return () => {
      cancelAnimationFrame(reveal);
      cancelAnimationFrame(frame);
      window.removeEventListener("load", onLoad);
      if (idle) window.cancelIdleCallback?.(idle);
      if (wait) window.clearTimeout(wait);
      observer?.disconnect();
    };
  }, [scene, colors, animate, speed, narrow, w, h, fontSize, iconSize]);
  return /* @__PURE__ */ _jsxs("div", { ref, style: { position: "relative", width: "100%", height: "100%", overflow: "visible", opacity: shown || isStatic ? 1 : 0, transition: reduced ? void 0 : "opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1)", ...style }, children: [w > 0 && /* @__PURE__ */ _jsx("canvas", { ref: canvasRef, "aria-hidden": "true", style: { position: "absolute", left: -PAD, top: -PAD, width: w + PAD * 2, height: h + PAD * 2, pointerEvents: "none" } }), w > 0 && !narrow && scene && /* @__PURE__ */ _jsxs(_Fragment, { children: [beforeLabel && /* @__PURE__ */ _jsx(Tag, { top: scene.streamsIn[0].y0 - 52, left: inset, color: beforeColor, text: beforeLabel, textColor: labelColor }), afterLabel && /* @__PURE__ */ _jsx(Tag, { top: scene.streamsIn[0].y0 - 52, right: inset, color: accent, text: afterLabel, textColor: labelColor })] }), w > 0 && // The node: the brand logo on a filled disc in a ring, with a soft halo pulsing out from it, so it reads as working.
  /* @__PURE__ */ _jsxs("div", { style: { position: "absolute", left: cx, top: ny, width: diameter, height: diameter, transform: "translate(-50%, -50%)" }, children: [animate && /* @__PURE__ */ _jsx("span", { style: { position: "absolute", inset: 0, borderRadius: "50%", border: `1.5px solid ${accent}`, animation: "channel-flow-halo 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite" } }), /* @__PURE__ */ _jsx("div", { style: { position: "absolute", inset: 0, borderRadius: "50%", background: nodeColor, border: `1.5px solid ${accent}`, display: "grid", placeItems: "center" }, children: /* @__PURE__ */ _jsx("img", { src: logoSrc, srcSet: logo?.src ? logo.srcSet : void 0, alt: logo?.alt || "Metrivo", draggable: false, style: { width: narrow ? 28 : 34, height: narrow ? 28 : 34, objectFit: "contain", display: "block" } }) })] }), w > 0 && chipList.length > 0 && /* @__PURE__ */ _jsx(Chips, { list: chipList, animate, left: cx, top: ny - half * HALO_SCALE - (narrow ? 34 : 42), narrow, background: accent, color: chipTextColor }), /* @__PURE__ */ _jsx("style", { children: `@keyframes channel-flow-halo{from{opacity:.55;scale:1}to{opacity:0;scale:${HALO_SCALE}}}@keyframes channel-flow-chip-in{from{opacity:0;translate:0 10px;filter:blur(2px)}to{opacity:1;translate:0 0;filter:blur(0)}}@keyframes channel-flow-chip-out{from{opacity:1;translate:0 0}to{opacity:0;translate:0 -10px}}` })] });
}
function Chips({ list, animate, left, top, narrow, background, color }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!animate || list.length < 2) return;
    const timer = window.setInterval(() => setI((c) => c + 1), CHIP_MS);
    return () => window.clearInterval(timer);
  }, [animate, list.length]);
  const pill = (n, state) => /* @__PURE__ */ _jsxs("div", { "aria-hidden": state === "out" || void 0, style: { position: "absolute", left, top, transform: "translate(-50%, -50%)", display: "inline-flex", alignItems: "center", gap: 8, padding: narrow ? "8px 14px" : "9px 16px", borderRadius: 999, background, color, fontFamily: FONT, fontSize: narrow ? 13 : 14, fontWeight: 500, whiteSpace: "nowrap", animation: state === "in" ? `channel-flow-chip-in ${IN_MS}ms cubic-bezier(0.22, 1, 0.36, 1) ${OUT_MS - 60}ms both` : state === "out" ? `channel-flow-chip-out ${OUT_MS}ms cubic-bezier(0.64, 0, 0.78, 0) both` : void 0 }, children: [/* @__PURE__ */ _jsx("svg", { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round", style: { stroke: color }, children: /* @__PURE__ */ _jsx("path", { d: "M5 12l5 5L20 7" }) }), list[n % list.length]] }, n);
  return /* @__PURE__ */ _jsxs(_Fragment, { children: [animate && i > 0 && pill(i - 1, "out"), pill(i, animate && i > 0 ? "in" : "still")] });
}
function Tag({ top, left, right, color, text, textColor }) {
  const dot = /* @__PURE__ */ _jsx("span", { style: { width: 6, height: 6, borderRadius: 9, background: color, display: "inline-block" } });
  return /* @__PURE__ */ _jsxs("div", { style: { position: "absolute", top: top - 8, left, right, display: "flex", alignItems: "center", gap: 8, fontFamily: FONT, fontSize: 12, fontWeight: 500, color: textColor, whiteSpace: "nowrap" }, children: [left !== void 0 && dot, text, right !== void 0 && dot] });
}
var DEFAULT_STREAMS = [{ channel: "email", label: "Email", messages: "RE: RE: FW: invoice from Acme?? need it by fri\nFwd: vendor W-9 attached, please file asap" }, { channel: "chat", label: "Chat", messages: "hey can someone get dana a laptop, she starts monday\nwho owns this? any update?" }, { channel: "sheet", label: "Sheets", messages: "Q3_tracker_v7.xlsx \xB7 row 48 still says pending\nbudget_FINAL_v3 \xB7 who approved this line?" }, { channel: "form", label: "Forms", messages: "Access request \xB7 Okta admin for J. Park \xB7 urgent!!\nNew vendor form \xB7 tax ID missing" }];
var DEFAULT_OUTPUT = "REQ-2291 \xB7 Acme invoice $4,200 \u2192 Finance \xB7 approved by policy \u2713      REQ-2292 \xB7 Laptop for Dana \u2192 IT \xB7 due Mon \u2713      REQ-2293 \xB7 Okta admin for J. Park \u2192 nudged Sam \u2713      REQ-2294 \xB7 Vendor W-9 \u2192 filed \u2713      ";
var DEFAULT_CHIPS = "Filed REQ-2291\nRouted to IT\nAsked for the missing tax ID\nApproved by policy\nNudged Sam\nMerged 3 duplicate threads";
addPropertyControls(ChannelFlow, { streams: { type: ControlType.Array, title: "Channels", maxCount: 4, control: { type: ControlType.Object, controls: { channel: { type: ControlType.Enum, title: "Icon", options: ["email", "chat", "sheet", "form"], optionTitles: ["Email", "Chat", "Sheet", "Form"], defaultValue: "email" }, label: { type: ControlType.String, title: "Label", defaultValue: "Email" }, messages: { type: ControlType.String, title: "Messages", displayTextArea: true, defaultValue: "RE: RE: FW: invoice from Acme?? need it by fri" } } }, defaultValue: DEFAULT_STREAMS }, output: { type: ControlType.String, title: "Line Out", displayTextArea: true, defaultValue: DEFAULT_OUTPUT }, chips: { type: ControlType.String, title: "Chips", description: "One per line.", displayTextArea: true, defaultValue: DEFAULT_CHIPS }, beforeLabel: { type: ControlType.String, title: "Before Label", defaultValue: "Before Metrivo" }, afterLabel: { type: ControlType.String, title: "After Label", defaultValue: "With Metrivo" }, nodeBottom: { type: ControlType.Number, title: "Node Bottom", defaultValue: 150, min: 40, max: 600, step: 1, unit: "px" }, speed: { type: ControlType.Number, title: "Speed", defaultValue: 52, min: 10, max: 160, step: 1, unit: "px/s" }, lineColor: { type: ControlType.Color, title: "Line Color", defaultValue: "#CFEEDD" }, textColor: { type: ControlType.Color, title: "Text Color", defaultValue: "#A8C7B6" }, accent: { type: ControlType.Color, title: "Accent", defaultValue: "#8FD3AE" }, labelColor: { type: ControlType.Color, title: "Label Color", defaultValue: "#93A399" }, nodeColor: { type: ControlType.Color, title: "Node Color", defaultValue: "#8FD3AE" }, logo: { type: ControlType.ResponsiveImage, title: "Logo", description: "Your brand mark. Leave empty to use the Metrivo mark." }, markColor: { type: ControlType.Color, title: "Mark Color", description: "Colour of the default mark.", defaultValue: "#10372A", hidden: (p) => !!p.logo?.src }, chipTextColor: { type: ControlType.Color, title: "Chip Text", defaultValue: "#10372A" }, beforeColor: { type: ControlType.Color, title: "Before Dot", defaultValue: "#FF6A5C" } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "ChannelFlow", "slots": [], "annotations": { "framerSupportedLayoutHeight": "fixed", "framerContractVersion": "1", "framerSupportedLayoutWidth": "fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  ChannelFlow as default
};
