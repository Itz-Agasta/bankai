// http-url:https://framerusercontent.com/modules/aTe64xdHqrYQIijaIJuB/uIixS7tydPvJH8LsyZ1F/ScrollStatement.js
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "unframer";
import { useMotionValueEvent, useScroll } from "unframer";
import { useMemo, useRef, useState } from "react";
var SLACK = "M 3.361 10.11 C 3.359 11.037 2.608 11.788 1.681 11.792 C 0.754 11.789 0.003 11.038 0 10.11 C 0.003 9.183 0.754 8.432 1.681 8.43 L 3.361 8.43 Z M 4.209 10.11 C 4.211 9.183 4.962 8.432 5.889 8.43 C 6.816 8.432 7.567 9.183 7.57 10.11 L 7.57 14.319 C 7.567 15.246 6.816 15.997 5.889 16 C 4.962 15.997 4.212 15.246 4.209 14.319 Z M 5.889 3.361 C 4.963 3.358 4.212 2.608 4.209 1.681 C 4.212 0.754 4.962 0.003 5.889 0 C 6.816 0.003 7.567 0.754 7.57 1.681 L 7.57 3.361 Z M 5.889 4.209 C 6.816 4.212 7.567 4.962 7.57 5.889 C 7.567 6.816 6.816 7.567 5.889 7.57 L 1.681 7.57 C 0.754 7.567 0.003 6.816 0 5.889 C 0.003 4.962 0.754 4.212 1.681 4.209 Z M 12.637 5.889 C 12.641 4.962 13.392 4.212 14.319 4.209 C 15.246 4.212 15.997 4.962 16 5.889 C 15.997 6.816 15.246 7.567 14.319 7.57 L 12.637 7.57 Z M 11.792 5.889 C 11.789 6.817 11.037 7.567 10.11 7.57 C 9.183 7.567 8.432 6.816 8.43 5.889 L 8.43 1.681 C 8.432 0.754 9.183 0.003 10.11 0 C 11.038 0.003 11.789 0.754 11.792 1.681 Z M 10.11 12.637 C 11.038 12.64 11.789 13.391 11.792 14.319 C 11.789 15.246 11.038 15.997 10.11 16 C 9.183 15.997 8.432 15.246 8.43 14.319 L 8.43 12.637 Z M 10.11 11.792 C 9.182 11.789 8.431 11.038 8.43 10.11 C 8.432 9.183 9.183 8.432 10.11 8.43 L 14.319 8.43 C 15.246 8.432 15.997 9.183 16 10.11 C 15.997 11.038 15.246 11.789 14.319 11.792 Z";
var CAP_HEIGHT = 0.727;
function Glyph({ token, color }) {
  if (token === "slack") return /* @__PURE__ */ _jsx("svg", { viewBox: "0 0 16 16", width: "46%", height: "46%", style: { fill: color }, "aria-hidden": "true", children: /* @__PURE__ */ _jsx("path", { d: SLACK }) });
  const paths = { mail: /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "3" }), /* @__PURE__ */ _jsx("path", { d: "M4 7l8 6 8-6" })] }), sheet: /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx("rect", { x: "4", y: "3", width: "16", height: "18", rx: "3" }), /* @__PURE__ */ _jsx("path", { d: "M4 9h16M4 15h16M10 3v18" })] }), bolt: /* @__PURE__ */ _jsx("path", { d: "M13 3L5 14h6l-1 7 8-11h-6z" }) };
  return /* @__PURE__ */ _jsx("svg", { viewBox: "0 0 24 24", width: "46%", height: "46%", fill: "none", style: { stroke: color }, strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: paths[token] });
}
function ScrollStatement(props) {
  const { text = "Requests in {slack} Slack, approvals in {mail} email, status in {sheet} four spreadsheets. Your team became the integration layer. | Metrivo hands that job to agents, and gives you the receipts.", fontFamily = '"Inter", sans-serif', fontSize = 54, lineHeight = 1.14, letterSpacing = -0.025, weight = 500, color = "#10372A", dimColor = "#86968D", iconColor = "#10372A", chipColor = "#FFFFFF", chipBorder = "#D5DED3", scrub = true, style } = props;
  const ref = useRef(null);
  const isStatic = useIsStaticRenderer();
  const { parts, resting, words } = useMemo(() => {
    const [head, tail = ""] = text.split("|");
    const tokens = (head.trim() + " \u2063 " + tail.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    let rest = 0;
    const list = tokens.map((t) => {
      if (t === "\u2063") {
        rest = count;
        return null;
      }
      const icon = t.match(/^\{(slack|mail|sheet|bolt)\}$/);
      const item = icon ? { icon: icon[1], word: "", index: count } : { icon: null, word: t, index: count };
      count += 1;
      return item;
    });
    return { parts: list.filter(Boolean), resting: rest, words: count };
  }, [text]);
  const [filled, setFilled] = useState(resting);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!scrub || isStatic) return;
    const next = Math.round(p * words);
    if (next !== filled) setFilled(next);
  });
  const lit = isStatic || !scrub ? resting : filled;
  const chip = fontSize * 0.96;
  const chipDrop = CAP_HEIGHT / 2 - 0.48;
  return /* @__PURE__ */ _jsx("p", { ref, style: { position: "relative", margin: 0, width: "100%", fontFamily, fontSize, lineHeight, letterSpacing: `${letterSpacing}em`, fontWeight: weight, ...{ textWrap: "balance" }, ...style }, children: parts.map((p) => /* @__PURE__ */ _jsxs("span", { style: { color: p.index < lit ? color : dimColor, transition: "color 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }, children: [p.icon ? /* @__PURE__ */ _jsx("span", { style: { display: "inline-block", boxSizing: "border-box", overflow: "hidden", width: chip, height: chip, margin: "0 0.08em", verticalAlign: `${chipDrop}em`, borderRadius: chip * 0.27, background: chipColor, border: `1px solid ${chipBorder}`, opacity: p.index < lit ? 1 : 0.55, transition: "opacity 0.35s" }, children: /* @__PURE__ */ _jsx("span", { style: { display: "grid", placeItems: "center", width: "100%", height: "100%" }, children: /* @__PURE__ */ _jsx(Glyph, { token: p.icon, color: iconColor }) }) }) : p.word, " "] }, p.index)) });
}
addPropertyControls(ScrollStatement, { text: { type: ControlType.String, title: "Text", displayTextArea: true, defaultValue: "Requests in {slack} Slack, approvals in {mail} email, status in {sheet} four spreadsheets. Your team became the integration layer. | Metrivo hands that job to agents, and gives you the receipts.", description: "Use {slack}, {mail}, {sheet} or {bolt} for icons. | marks where the fill rests before scrolling." }, fontFamily: { type: ControlType.String, title: "Font", defaultValue: '"Inter", sans-serif' }, fontSize: { type: ControlType.Number, title: "Size", defaultValue: 54, min: 16, max: 120, step: 1, unit: "px" }, lineHeight: { type: ControlType.Number, title: "Line Height", defaultValue: 1.14, min: 0.8, max: 2, step: 0.01 }, letterSpacing: { type: ControlType.Number, title: "Tracking", defaultValue: -0.025, min: -0.1, max: 0.1, step: 5e-3, unit: "em" }, weight: { type: ControlType.Number, title: "Weight", defaultValue: 500, min: 300, max: 800, step: 100 }, color: { type: ControlType.Color, title: "Filled", defaultValue: "#10372A" }, dimColor: { type: ControlType.Color, title: "Unfilled", defaultValue: "#86968D" }, iconColor: { type: ControlType.Color, title: "Icon Color", defaultValue: "#10372A" }, chipColor: { type: ControlType.Color, title: "Icon Chip", defaultValue: "#FFFFFF" }, chipBorder: { type: ControlType.Color, title: "Chip Border", defaultValue: "#D5DED3" }, scrub: { type: ControlType.Boolean, title: "Fill on Scroll", defaultValue: true } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "ScrollStatement", "slots": [], "annotations": { "framerContractVersion": "1", "framerSupportedLayoutWidth": "fixed", "framerSupportedLayoutHeight": "auto" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  ScrollStatement as default
};
