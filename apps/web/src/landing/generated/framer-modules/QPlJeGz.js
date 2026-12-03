// http-url:https://framerusercontent.com/modules/nIxLsrgnXjvbXAOWaxJ9/DHOLa4b7DrJV2Chyx1X4/CountUp.js
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "unframer";
import { useInView } from "unframer";
import { useEffect, useMemo, useRef, useState } from "react";
function parse(value) {
  const parts = [];
  const re = /\d[\d,]*(?:\.\d+)?/g;
  let last = 0;
  let m;
  while (m = re.exec(value)) {
    if (m.index > last) parts.push({ text: value.slice(last, m.index), target: null, decimals: 0, grouped: false, pad: 0 });
    const raw = m[0];
    const clean = raw.replace(/,/g, "");
    const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
    const whole = clean.split(".")[0];
    const pad = whole.length > 1 && whole.startsWith("0") ? whole.length : 0;
    parts.push({ text: raw, target: parseFloat(clean), decimals, grouped: raw.includes(","), pad });
    last = m.index + raw.length;
  }
  if (last < value.length) parts.push({ text: value.slice(last), target: null, decimals: 0, grouped: false, pad: 0 });
  return parts;
}
function format(n, p) {
  let fixed = n.toFixed(p.decimals);
  if (p.pad) {
    const [int2, dec2] = fixed.split(".");
    fixed = int2.padStart(p.pad, "0") + (dec2 !== void 0 ? "." + dec2 : "");
  }
  if (!p.grouped) return fixed;
  const [int, dec] = fixed.split(".");
  return int.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (dec ? "." + dec : "");
}
var easeOut = (t) => 1 - Math.pow(1 - t, 4);
var easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
var RECOUNT_MAX = 1.2;
function CountUp(props) {
  const { value = "1,284", fontFamily = '"Inter", sans-serif', fontSize = 52, fontWeight = 500, letterSpacing = -0.03, lineHeight = 1, color = "#10372A", align = "left", duration = 1.6, delay = 0, style } = props;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const isStatic = useIsStaticRenderer();
  const parts = useMemo(() => parse(String(value ?? "")), [value]);
  const [progress, setProgress] = useState(0);
  const from = useRef([]);
  const shown = useRef([]);
  const counted = useRef(false);
  const startedFor = useRef(value);
  useEffect(() => {
    startedFor.current = value;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (isStatic || reduce) {
      setProgress(1);
      return;
    }
    if (!inView) return;
    const recount = counted.current;
    from.current = recount ? shown.current.slice() : [];
    const length = recount ? Math.min(duration, RECOUNT_MAX) : duration;
    const wait = recount ? 0 : delay;
    counted.current = true;
    setProgress(0);
    let frame = 0;
    let start = 0;
    const tick = (now2) => {
      if (!start) start = now2 + wait * 1e3;
      const t = Math.min(1, Math.max(0, (now2 - start) / (length * 1e3)));
      setProgress(recount ? easeInOut(t) : easeOut(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isStatic, duration, delay, value]);
  const pending = counted.current && startedFor.current !== value;
  const base = pending ? shown.current : from.current;
  const amount = pending ? 0 : progress;
  let k = 0;
  const now = [];
  const text = parts.map((p) => {
    if (p.target === null) return p.text;
    const start = base[k] ?? 0;
    const n = start + (p.target - start) * amount;
    now[k++] = n;
    return format(n, p);
  }).join("");
  if (!pending) shown.current = now;
  const final = parts.map((p) => p.text).join("");
  const font = { fontFamily, fontSize, fontWeight, letterSpacing: `${letterSpacing}em`, lineHeight, color, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
  return /* @__PURE__ */ _jsxs("span", { ref, style: { position: "relative", display: "inline-grid", textAlign: align, ...font, ...style }, children: [/* @__PURE__ */ _jsx("span", { style: SR_ONLY, children: final }), /* @__PURE__ */ _jsx("span", { "aria-hidden": "true", style: { gridArea: "1 / 1", visibility: "hidden" }, children: final }), /* @__PURE__ */ _jsx("span", { "aria-hidden": "true", style: { gridArea: "1 / 1" }, children: text })] });
}
var SR_ONLY = { position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 };
addPropertyControls(CountUp, { value: { type: ControlType.String, title: "Value", defaultValue: "1,284" }, fontFamily: { type: ControlType.String, title: "Font", defaultValue: '"Inter", sans-serif' }, fontSize: { type: ControlType.Number, title: "Size", defaultValue: 52, min: 8, max: 200, step: 1, unit: "px" }, fontWeight: { type: ControlType.Number, title: "Weight", defaultValue: 500, min: 100, max: 900, step: 100 }, letterSpacing: { type: ControlType.Number, title: "Tracking", defaultValue: -0.03, min: -0.1, max: 0.2, step: 5e-3, unit: "em" }, lineHeight: { type: ControlType.Number, title: "Line Height", defaultValue: 1, min: 0.6, max: 2, step: 0.05 }, color: { type: ControlType.Color, title: "Color", defaultValue: "#10372A" }, align: { type: ControlType.Enum, title: "Align", defaultValue: "left", options: ["left", "center", "right"], displaySegmentedControl: true }, duration: { type: ControlType.Number, title: "Duration", defaultValue: 1.6, min: 0.2, max: 5, step: 0.1, unit: "s" }, delay: { type: ControlType.Number, title: "Delay", defaultValue: 0, min: 0, max: 3, step: 0.05, unit: "s" } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "CountUp", "slots": [], "annotations": { "framerSupportedLayoutHeight": "auto", "framerContractVersion": "1", "framerSupportedLayoutWidth": "auto" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  CountUp as default
};
