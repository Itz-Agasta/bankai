// http-url:https://framerusercontent.com/modules/BoR7ROgNZD3w2w4gy0kf/rm3Rj70IdzWyONYWja63/jVz1ZKxyy.js
import { jsx as _jsx4, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls3, ComponentViewportProvider, ControlType as ControlType3, cx as cx2, getFonts, getFontsFromSharedStyle, RichText, SmartComponentScopedContainer, useComponentViewport, useLocaleInfo, useVariantState, withCodeBoundaryForOverrides, withCSS as withCSS2 } from "unframer";
import { LayoutGroup, motion as motion3, MotionConfigContext } from "unframer";
import * as React2 from "react";
import { useRef as useRef3 } from "react";

// http-url:https://framerusercontent.com/modules/rxJfMKVVDRjYeakaDAr8/J8YimO5r3Jmjs2fOIpgc/b9nZ1SP7E.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, useSVGTemplate, withCSS } from "unframer";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = "var(--framer-icon-mask)";
var Base = /* @__PURE__ */ forwardRef2(function(props, ref) {
  return /* @__PURE__ */ _jsx("svg", { ...props, ref, children: props.children });
});
var MotionSVG = motion.create(Base);
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(MotionSVG, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx("svg", { ...rest, ref, children });
});
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 3 C 0 1.343 1.343 0 3 0 C 4.657 0 6 1.343 6 3 C 6 4.657 4.657 6 3 6 C 1.343 6 0 4.657 0 3 Z" fill="transparent" height="6px" id="kJIhrzQQc" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(3 16)" width="6px"/><path d="M 6 14 L 14.5 14 C 16.433 14 18 12.433 18 10.5 C 18 8.567 16.433 7 14.5 7 L 3.5 7 C 1.567 7 0 5.433 0 3.5 C 0 1.567 1.567 0 3.5 0 L 12 0" fill="transparent" height="14px" id="jnwMZpt68" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(3 5)" width="18px"/><path d="M 0 3 C 0 1.343 1.343 0 3 0 C 4.657 0 6 1.343 6 3 C 6 4.657 4.657 6 3 6 C 1.343 6 0 4.657 0 3 Z" fill="transparent" height="6px" id="HsVIFjffY" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(15 2)" width="6px"/></svg>';
var getProps = ({ color, height, id, width, width1, ...props }) => {
  return { ...props, JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2, P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)" };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className: className5, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps(props);
  const href = useSVGTemplate("1875504585", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-i0sw1", className5), layoutId, ref, role: "presentation", style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-i0sw1 { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-i0sw1");
Icon.displayName = "Route";
var b9nZ1SP7E_default = Icon;
addPropertyControls(Icon, { P_DcoRcrY: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType.Color }, JEeZYcamG: { defaultValue: 2, displayStepper: true, hidden: false, max: 16, min: 1, title: "Width", type: ControlType.Number } });

// http-url:https://framerusercontent.com/modules/t4xZLbLReEBVDsv0LdSv/2lunlD2BaPfTSSb04YSu/BinaryDecode.js
import { jsx as _jsx2, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { forwardRef as forwardRef3, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useIsStaticRenderer } from "unframer";
var FLIP_MS = 80;
var SETTLE_MS = 280;
var LEAD_MS = 200;
var PER_CHAR_MS = 36;
var MIN_MS = 1e3;
var MAX_MS = 1800;
var BIT_OPACITY = 0.5;
var BIT_FONT = "inherit";
var EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
var MAX_SNAP_PX = 0.3;
var HANDOFF_MS = 220;
var ALIGN_MS = 150;
var FOCUS_MARGIN = "0px 0px -28% 0px";
var HOLD_MAX_MS = 900;
var PAGE_SETTLE_MS = 1400;
var FALLBACK_MS = 3500;
var FALLBACK_CSS = "@keyframes binary-decode-fallback{to{-webkit-text-fill-color:currentcolor}}";
var useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
function hash(i, seed) {
  let h = Math.imul(i + 1, 374761393) + Math.imul(seed + 7, 668265263) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
var easeInOutSine = (x) => -(Math.cos(Math.PI * x) - 1) / 2;
function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
var isOverlay = (n) => n instanceof HTMLElement && n.dataset.binaryOverlay !== void 0;
function textOf(el) {
  let text = "";
  el.childNodes.forEach((n) => {
    if (!isOverlay(n)) text += n.textContent || "";
  });
  return text;
}
function decode(el, held, onDone) {
  const style = getComputedStyle(el);
  const overlay = document.createElement("div");
  overlay.dataset.binaryOverlay = "";
  overlay.setAttribute("aria-hidden", "true");
  Object.assign(overlay.style, { position: "absolute", left: "0", top: "0", width: "100%", height: "100%", margin: "0", boxSizing: "border-box", padding: style.padding, display: style.display.startsWith("inline") ? "block" : style.display, flexDirection: style.flexDirection, justifyContent: style.justifyContent, alignItems: style.alignItems, pointerEvents: "none", userSelect: "none", zIndex: "1", WebkitTextFillColor: "currentcolor", opacity: "0", transition: `opacity 200ms ${EASE}` });
  const real = [];
  const breaks = /* @__PURE__ */ new Set();
  const range = document.createRange();
  const scan = document.createTreeWalker(el, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let lastTop = 0;
  let lastHeight = 0;
  let lastBlock = null;
  let forced = false;
  let whiteSpace = "";
  while (scan.nextNode()) {
    const node = scan.currentNode;
    if (node instanceof HTMLBRElement) forced = true;
    if (!(node instanceof Text)) continue;
    const block = node.parentElement?.closest("p, h1, h2, h3, h4, h5, h6, li, blockquote") ?? null;
    if (block !== lastBlock && real.length) forced = true;
    lastBlock = block;
    if (!whiteSpace && node.parentElement) whiteSpace = getComputedStyle(node.parentElement).whiteSpace;
    let at = 0;
    for (const ch of Array.from(node.data)) {
      const len = ch.length;
      if (!/\s/.test(ch)) {
        range.setStart(node, at);
        range.setEnd(node, at + len);
        const r = range.getBoundingClientRect();
        if (r.height) {
          if (real.length && !forced && r.top > lastTop + lastHeight * 0.5) breaks.add(real.length);
          lastTop = r.top;
          lastHeight = r.height;
        }
        forced = false;
        real.push({ node, at, len });
      }
      at += len;
    }
  }
  overlay.style.whiteSpace = /^(pre|pre-wrap|break-spaces)$/.test(whiteSpace) ? "pre" : "nowrap";
  el.childNodes.forEach((n2) => {
    if (!isOverlay(n2)) overlay.appendChild(n2.cloneNode(true));
  });
  const copyWhiteSpace = overlay.style.whiteSpace;
  overlay.querySelectorAll("*").forEach((n2) => n2.style.whiteSpace = copyWhiteSpace);
  overlay.querySelectorAll("[id]").forEach((n2) => n2.removeAttribute("id"));
  overlay.querySelectorAll("a, button, input, [tabindex]").forEach((n2) => n2.setAttribute("tabindex", "-1"));
  const madeRelative = style.position === "static";
  if (madeRelative) el.style.position = "relative";
  el.appendChild(overlay);
  const texts = [];
  const walker = document.createTreeWalker(overlay, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) texts.push(walker.currentNode);
  const cells = [];
  for (const node of texts) {
    const fragment = document.createDocumentFragment();
    const bits = [];
    let first = null;
    for (const ch of Array.from(node.data)) {
      if (/\s/.test(ch)) {
        fragment.append(ch);
        continue;
      }
      if (breaks.has(cells.length)) fragment.append(document.createElement("br"));
      const cell = document.createElement("span");
      cell.style.position = "relative";
      const letter = document.createElement("span");
      letter.textContent = ch;
      letter.style.opacity = "0";
      letter.style.transition = `opacity ${SETTLE_MS}ms ${EASE}`;
      const bit = document.createElement("span");
      Object.assign(bit.style, { position: "absolute", left: "0", right: "0", top: "0", display: "flex", justifyContent: "center", whiteSpace: "pre", textTransform: "none", fontFamily: BIT_FONT, fontVariantNumeric: "tabular-nums", opacity: String(BIT_OPACITY), transition: `opacity ${Math.round(SETTLE_MS * 0.6)}ms ${EASE}` });
      cell.append(letter, bit);
      fragment.append(cell);
      if (!first) first = cell;
      bits.push(bit);
      cells.push({ letter, bit, at: 0, next: 0, on: false });
    }
    node.replaceWith(fragment);
    if (first) {
      const height = `${first.offsetHeight}px`;
      for (const bit of bits) bit.style.lineHeight = height;
    }
  }
  const nudge = cells.map(() => ({ x: 0, y: 0 }));
  const align = () => {
    const box = el.getBoundingClientRect();
    const scaleX = el.offsetWidth && box.width ? box.width / el.offsetWidth : 1;
    const scaleY = el.offsetHeight && box.height ? box.height / el.offsetHeight : 1;
    const targets = cells.map((_, i) => {
      const char = real[i];
      if (!char || !char.node.isConnected) return null;
      range.setStart(char.node, char.at);
      range.setEnd(char.node, char.at + char.len);
      return range.getBoundingClientRect();
    });
    const placed = cells.map((cell) => cell.letter.getBoundingClientRect());
    cells.forEach((cell, i) => {
      const a = targets[i];
      const b = placed[i];
      if (!a || !a.width || !b.width) return;
      const dx = (a.left - b.left) / scaleX;
      const dy = (a.top - b.top) / scaleY;
      if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return;
      nudge[i].x += dx;
      nudge[i].y += dy;
      const cellStyle = cell.letter.parentElement.style;
      cellStyle.left = `${nudge[i].x}px`;
      cellStyle.top = `${nudge[i].y}px`;
    });
  };
  align();
  let aligned = 0;
  let frame = 0;
  const remove = () => {
    cancelAnimationFrame(frame);
    overlay.remove();
    if (madeRelative) el.style.position = "";
  };
  const n = cells.length;
  if (!n) {
    remove();
    el.style.webkitTextFillColor = "";
    onDone();
    return { cancel: () => {
    }, release: () => {
    } };
  }
  const total = Math.min(MAX_MS, Math.max(MIN_MS, LEAD_MS + n * PER_CHAR_MS + SETTLE_MS));
  const sweep = total - LEAD_MS - SETTLE_MS;
  const jitter = Math.min(70, sweep / n * 2.5);
  const seed = Math.floor(Math.random() * 1e6);
  cells.forEach((cell, i) => {
    const x = n === 1 ? 0 : i / (n - 1);
    cell.at = Math.max(LEAD_MS * 0.6, LEAD_MS + easeInOutSine(x) * sweep + (hash(i, seed) - 0.5) * jitter);
    cell.next = hash(i, seed + 1) * FLIP_MS;
    cell.bit.textContent = hash(i, seed + 2) < 0.5 ? "0" : "1";
  });
  const end = Math.max(...cells.map((c) => c.at)) + SETTLE_MS;
  const offset = () => {
    let worst = 0;
    cells.forEach((cell, i) => {
      const char = real[i];
      if (!char) return;
      range.setStart(char.node, char.at);
      range.setEnd(char.node, char.at + char.len);
      const a = range.getBoundingClientRect();
      const b = cell.letter.getBoundingClientRect();
      if (a.width && b.width) worst = Math.max(worst, Math.abs(a.left - b.left), Math.abs(a.top - b.top));
    });
    return worst;
  };
  const start = performance.now();
  let releasedAt = held ? null : 0;
  let roll = 0;
  frame = requestAnimationFrame(() => {
    overlay.style.opacity = "1";
    const tick = (now) => {
      const t = now - start;
      if (releasedAt === null && t >= HOLD_MAX_MS) releasedAt = t;
      if (releasedAt !== null && now < PAGE_SETTLE_MS) releasedAt = t;
      const swept = releasedAt === null ? -1 : t - releasedAt;
      if (t - aligned >= ALIGN_MS) {
        aligned = t;
        align();
      }
      for (let i = 0; i < n; i++) {
        const cell = cells[i];
        if (cell.on) continue;
        if (swept >= cell.at) {
          cell.on = true;
          cell.letter.style.opacity = "1";
          cell.bit.style.opacity = "0";
        } else if (t >= cell.next) {
          roll++;
          cell.bit.textContent = hash(i, seed + roll * 31) < 0.5 ? "0" : "1";
          cell.next = t + FLIP_MS * (0.75 + hash(i, seed + roll) * 0.5);
        }
      }
      if (swept >= end) {
        align();
        el.style.webkitTextFillColor = "";
        if (offset() > MAX_SNAP_PX) {
          overlay.style.transition = `opacity ${HANDOFF_MS}ms ${EASE}`;
          overlay.style.opacity = "0";
          window.setTimeout(remove, HANDOFF_MS + 40);
        } else remove();
        onDone();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  });
  return { cancel: remove, release: () => {
    if (releasedAt === null) releasedAt = performance.now() - start;
  } };
}
function withBinaryDecode(Component3) {
  return /* @__PURE__ */ forwardRef3((props, ref) => {
    const isStatic = useIsStaticRenderer();
    const root = useRef(null);
    const [phase, setPhase] = useState("ssr");
    const decoding = useRef(null);
    const inView = useRef(false);
    const focused = useRef(false);
    const decoded = useRef(false);
    const lastText = useRef(null);
    const setRefs = useCallback((el) => {
      root.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    }, [ref]);
    const run = useCallback((held) => {
      const el = root.current;
      if (!el) return;
      decoding.current?.cancel();
      el.style.webkitTextFillColor = "transparent";
      lastText.current = textOf(el);
      const current = decode(el, held, () => {
        if (decoding.current === current) decoding.current = null;
        setPhase("shown");
      });
      decoding.current = current;
      if (held && focused.current) current.release();
    }, []);
    useEffect(() => {
      const el = root.current;
      if (isStatic || !el || prefersReduced() || typeof IntersectionObserver === "undefined") {
        setPhase("shown");
        return;
      }
      setPhase("hidden");
      const onScreen = new IntersectionObserver(([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting && !decoded.current) {
          decoded.current = true;
          run(true);
        }
      });
      const inFocus = new IntersectionObserver(([entry]) => {
        focused.current = entry.isIntersecting;
        if (entry.isIntersecting) decoding.current?.release();
      }, { rootMargin: FOCUS_MARGIN });
      onScreen.observe(el);
      inFocus.observe(el);
      return () => {
        onScreen.disconnect();
        inFocus.disconnect();
        decoding.current?.cancel();
        decoding.current = null;
      };
    }, [isStatic, run]);
    useIsoLayoutEffect(() => {
      const el = root.current;
      if (!el || isStatic || !decoded.current) return;
      const text = textOf(el);
      if (lastText.current === null || text === lastText.current) return;
      lastText.current = text;
      if (inView.current && !prefersReduced()) {
        setPhase("hidden");
        run(false);
      }
    });
    if (isStatic) return /* @__PURE__ */ _jsx2(Component3, { ...props, ref });
    const style = phase === "shown" ? props.style : { ...props.style, WebkitTextFillColor: "transparent", ...phase === "ssr" ? { animation: `binary-decode-fallback 0s ${FALLBACK_MS}ms forwards` } : {} };
    return /* @__PURE__ */ _jsxs(_Fragment, { children: [phase === "ssr" && /* @__PURE__ */ _jsx2("style", { children: FALLBACK_CSS }), /* @__PURE__ */ _jsx2(Component3, { ...props, ref: setRefs, style })] });
  });
}

// http-url:https://framerusercontent.com/modules/F4CPaL4wPdGmUxDSgJjK/1h69U1sNi3vhMRPcts8x/TangleLine.js
import { jsx as _jsx3, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType2, useIsStaticRenderer as useIsStaticRenderer2 } from "unframer";
import { motion as motion2, useInView } from "unframer";
import { useEffect as useEffect2, useMemo, useRef as useRef2, useState as useState2 } from "react";
var EASE_OUT = [0.22, 1, 0.36, 1];
var LINE_SECONDS = 0.9;
var ROW_LAG = 0.12;
var KEYFRAMES = `
@keyframes tangleline-wave {
    from { transform: translate3d(0, var(--tl-amp), 0); opacity: 0.5; }
    to { transform: translate3d(0, calc(var(--tl-amp) * -1), 0); opacity: 1; }
}
@keyframes tangleline-pulse {
    from { transform: scale(1); }
    to { transform: scale(1.4); }
}
@media (prefers-reduced-motion: reduce) {
    .tangleline-dot { animation: none !important; }
}`;
function TangleLine(props) {
  const { dotColor = "rgba(16, 55, 42, 0.32)", lineColor = "#10372A", columns = 8, rows = 5, amplitude = 5, speed = 2.4, spread = 1, animate = true, style } = props;
  const ref = useRef2(null);
  const entered = useInView(ref, { once: true, amount: 0.6 });
  const visible = useInView(ref, { amount: 0 });
  const isStatic = useIsStaticRenderer2();
  const settled = !animate || isStatic || entered;
  const waving = animate && !isStatic;
  const [height, setHeight] = useState2(0);
  const cols = Math.max(2, Math.round(columns));
  const rowCount = Math.max(2, Math.round(rows));
  const period = Math.max(0.6, speed);
  useEffect2(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.height);
      setHeight((prev) => prev === next ? prev : next);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const rowGap = height > 0 ? height / (rowCount - 1) : Infinity;
  const lift = Math.min(amplitude, rowGap * 0.3);
  const dots = useMemo(() => {
    const out = [];
    for (let r = 0; r < rowCount; r++) {
      const calm = 1 - r / (rowCount - 1);
      for (let c = 0; c < cols; c++) {
        out.push({ key: `${r}-${c}`, left: c / (cols - 1) * 100, top: r / (rowCount - 1) * 100, column: c, row: r, onLine: r === rowCount - 1, lift: lift * Math.pow(calm, 0.8), phase: c / (cols - 1) * spread + r * ROW_LAG });
      }
    }
    return out;
  }, [cols, rowCount, lift, spread]);
  return /* @__PURE__ */ _jsxs2("div", { ref, "aria-hidden": "true", style: { position: "relative", width: "100%", height: "100%", ...style }, children: [/* @__PURE__ */ _jsx3("style", { children: KEYFRAMES }), /* @__PURE__ */ _jsx3(motion2.div, { initial: false, animate: { scaleX: settled ? 1 : 0 }, transition: { duration: LINE_SECONDS, ease: EASE_OUT, delay: 0.25 }, style: { position: "absolute", left: 0, right: 0, bottom: 0, height: 1.4, marginBottom: -0.7, background: lineColor, transformOrigin: "0% 50%" } }), dots.map((d) => {
    const size = d.onLine ? 5.2 : 3.8;
    const delay = d.onLine ? 0.25 + d.column / (cols - 1) * LINE_SECONDS * 0.85 : d.row * 0.06 + d.column * 0.03;
    const offset = -period * (spread + rowCount * ROW_LAG + 1 - d.phase);
    const wave = waving ? { animation: `${d.onLine ? "tangleline-pulse" : "tangleline-wave"} ${period / 2}s ease-in-out ${offset}s infinite alternate`, animationPlayState: visible ? "running" : "paused" } : isStatic && !d.onLine ? { transform: `translate3d(0, ${-d.lift * Math.sin(d.phase * Math.PI * 2)}px, 0)` } : {};
    return /* @__PURE__ */ _jsx3(motion2.span, { initial: false, animate: settled ? { opacity: 1, scale: 1 } : { opacity: 0, scale: d.onLine ? 0 : 0.6 }, transition: { duration: 0.7, ease: EASE_OUT, delay }, style: { position: "absolute", left: `${d.left}%`, top: `${d.top}%`, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }, children: /* @__PURE__ */ _jsx3("span", { className: "tangleline-dot", style: { display: "block", width: "100%", height: "100%", borderRadius: "50%", background: d.onLine ? lineColor : dotColor, "--tl-amp": `${d.lift}px`, ...wave } }) }, d.key);
  })] });
}
addPropertyControls2(TangleLine, { dotColor: { type: ControlType2.Color, title: "Dots", defaultValue: "rgba(16, 55, 42, 0.32)" }, lineColor: { type: ControlType2.Color, title: "Line", defaultValue: "#10372A" }, columns: { type: ControlType2.Number, title: "Columns", defaultValue: 8, min: 3, max: 16, step: 1 }, rows: { type: ControlType2.Number, title: "Rows", defaultValue: 5, min: 2, max: 8, step: 1 }, amplitude: { type: ControlType2.Number, title: "Wave Height", defaultValue: 5, min: 0, max: 16, step: 0.5, unit: "px" }, speed: { type: ControlType2.Number, title: "Wave Speed", defaultValue: 2.4, min: 0.6, max: 8, step: 0.1, unit: "s" }, spread: { type: ControlType2.Number, title: "Waves", defaultValue: 1, min: 0.25, max: 3, step: 0.25 }, animate: { type: ControlType2.Boolean, title: "Animate", defaultValue: true } });

// http-url:https://framerusercontent.com/modules/vTxKWYeXhFyF870FydxH/oDupTyOcVuHi1QgBztuz/QKWDX7mkJ.js
import { fontStore } from "unframer";
fontStore.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css2 = [`.framer-rZaTj .framer-styles-preset-yyr8jb:not(.rich-text-wrapper), .framer-rZaTj .framer-styles-preset-yyr8jb.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'tnum' on; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`];
var className = "framer-rZaTj";

// http-url:https://framerusercontent.com/modules/qs4flTqdH5uc4CLhIcMa/F60P2UurvyTyTdNvXkj9/rQK9NfBAn.js
import { fontStore as fontStore2 } from "unframer";
fontStore2.loadFonts(["Inter", "Inter-Bold", "Inter-BoldItalic", "Inter-Italic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2", weight: "400" }] }];
var css3 = ['.framer-u8LsU .framer-styles-preset-14za6qq:not(.rich-text-wrapper), .framer-u8LsU .framer-styles-preset-14za6qq.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.01em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }'];
var className2 = "framer-u8LsU";

// http-url:https://framerusercontent.com/modules/62pZibzI7rX9hBigAJiw/wcsuNkyuezUM8V7o9ckQ/ytgdpgAOX.js
import { fontStore as fontStore3 } from "unframer";
fontStore3.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css4 = ['.framer-irLLf .framer-styles-preset-1fkwacr:not(.rich-text-wrapper), .framer-irLLf .framer-styles-preset-1fkwacr.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 12px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }'];
var className3 = "framer-irLLf";

// http-url:https://framerusercontent.com/modules/OTRmFRIglwnBJWQK3q43/SX8jFekhsyjn3J9cPjQo/Z8Qj3Vqtl.js
import { fontStore as fontStore4 } from "unframer";
fontStore4.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts4 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css5 = ['.framer-5NaEr .framer-styles-preset-eibwkm:not(.rich-text-wrapper), .framer-5NaEr .framer-styles-preset-eibwkm.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.025em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }', '@media (max-width: 1439px) and (min-width: 1200px) { .framer-5NaEr .framer-styles-preset-eibwkm:not(.rich-text-wrapper), .framer-5NaEr .framer-styles-preset-eibwkm.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.025em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }', '@media (max-width: 1199px) and (min-width: 810px) { .framer-5NaEr .framer-styles-preset-eibwkm:not(.rich-text-wrapper), .framer-5NaEr .framer-styles-preset-eibwkm.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 28px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.025em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }', '@media (max-width: 809px) and (min-width: 0px) { .framer-5NaEr .framer-styles-preset-eibwkm:not(.rich-text-wrapper), .framer-5NaEr .framer-styles-preset-eibwkm.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.025em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }'];
var className4 = "framer-5NaEr";

// http-url:https://framerusercontent.com/modules/BoR7ROgNZD3w2w4gy0kf/rm3Rj70IdzWyONYWja63/jVz1ZKxyy.js
var RichTextWithBinaryDecode1qid1g8 = withCodeBoundaryForOverrides(RichText, { nodeId: "w7D1S987v", override: withBinaryDecode, scopeId: "jVz1ZKxyy" });
var RichTextWithBinaryDecode59k45m = withCodeBoundaryForOverrides(RichText, { nodeId: "N5q9OkRTq", override: withBinaryDecode, scopeId: "jVz1ZKxyy" });
var TangleLineFonts = getFonts(TangleLine);
var RouteFonts = getFonts(b9nZ1SP7E_default);
var RichTextWithBinaryDecode4k03oc = withCodeBoundaryForOverrides(RichText, { nodeId: "dPtpPCRal", override: withBinaryDecode, scopeId: "jVz1ZKxyy" });
var cycleOrder = ["SwDKpD9zG", "twgs9lLvC", "iRHHtev2E"];
var serializationHash = "framer-zpNQh";
var variantClassNames = { iRHHtev2E: "framer-v-kjz5gv", SwDKpD9zG: "framer-v-1nu0mtv", twgs9lLvC: "framer-v-14zvumv" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var animation = { filter: "blur(4px)", opacity: 1e-3, rotate: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 10 };
var transition2 = { delay: 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1], type: "tween" };
var textEffect = { effect: animation, repeat: false, startDelay: 0.05, threshold: 0.5, tokenization: "word", transition: transition2, trigger: "onInView", type: "appear" };
var Transition = ({ value, children }) => {
  const config = React2.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React2.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx4(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { Default: "SwDKpD9zG", Phone: "iRHHtev2E", Tablet: "twgs9lLvC" };
var Variants = motion3.create(React2.Fragment);
var getProps2 = ({ description, height, id, title, width, ...props }) => {
  return { ...props, EtJw_gSNn: description ?? props.EtJw_gSNn ?? "Intake, routing, approvals, follow-ups, audit and reporting. Each one replaces a chase your team used to do by hand.", ujUxuSVzr: title ?? props.ujUxuSVzr ?? "Six agents. One straight line.", variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "SwDKpD9zG" };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const fallbackRef = useRef3(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React2.useId();
  const { activeLocale, contentLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className5, layoutId, variant, ujUxuSVzr, EtJw_gSNn, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "SwDKpD9zG", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className3, className4, className2, className];
  const scopingClassNames = cx2(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx4(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx4(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx4(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs3(motion3.div, { ...restProps, ...gestureHandlers, className: cx2(scopingClassNames, "framer-1nu0mtv", className5, classNames), "data-framer-name": "Default", layoutDependency, layoutId: "SwDKpD9zG", ref: refBinding, style: { backgroundColor: "var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65)", borderBottomLeftRadius: 20, borderBottomRightRadius: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, ...style }, ...addPropertyOverrides({ iRHHtev2E: { "data-framer-name": "Phone" }, twgs9lLvC: { "data-framer-name": "Tablet" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsxs3(motion3.div, { className: "framer-178h0et", "data-framer-name": "Top", layoutDependency, layoutId: "w3iEZIufV", children: [/* @__PURE__ */ _jsxs3(motion3.div, { className: "framer-17jjax7", "data-framer-name": "Lineup", layoutDependency, layoutId: "w6B0YDlWN", children: [/* @__PURE__ */ _jsx4(RichTextWithBinaryDecode1qid1g8, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-1fkwacr", "data-styles-preset": "ytgdpgAOX", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4))" }, children: "Agent suite" }) }), className: "framer-1qid1g8", fonts: ["Inter"], layoutDependency, layoutId: "w7D1S987v", style: { "--extracted-r6o4lv": "var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4)" }, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx4(motion3.div, { className: "framer-157o86t", "data-framer-name": "Rule", layoutDependency, layoutId: "nzCunoTqK", style: { backgroundColor: "var(--token-98b47b2c-a2ba-4b9d-a574-1c7b4cf985c0)" } }), /* @__PURE__ */ _jsx4(RichTextWithBinaryDecode59k45m, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-1fkwacr", "data-styles-preset": "ytgdpgAOX", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4))" }, children: "6/6" }) }), className: "framer-59k45m", fonts: ["Inter"], layoutDependency, layoutId: "N5q9OkRTq", style: { "--extracted-r6o4lv": "var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4)" }, verticalAlignment: "top", withExternalLayout: true })] }), /* @__PURE__ */ _jsx4(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.h3, { className: "framer-styles-preset-eibwkm", "data-styles-preset": "Z8Qj3Vqtl", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-a0htzi, var(--token-283c79e1-b073-45b4-b133-a7313a5b517b))" }, children: "Title" }) }), className: "framer-cck58c", effect: textEffect, fonts: ["Inter"], layoutDependency, layoutId: "hWwCW1zLE", style: { "--extracted-a0htzi": "var(--token-283c79e1-b073-45b4-b133-a7313a5b517b)" }, text: ujUxuSVzr, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx4(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-14za6qq", "data-styles-preset": "rQK9NfBAn", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-60c651d1-603e-48f4-a8a1-a2297d43830e))" }, children: "Description" }) }), className: "framer-d05my7", fonts: ["Inter"], layoutDependency, layoutId: "CC4MDD8OC", style: { "--extracted-r6o4lv": "var(--token-60c651d1-603e-48f4-a8a1-a2297d43830e)" }, text: EtJw_gSNn, verticalAlignment: "top", withExternalLayout: true })] }), /* @__PURE__ */ _jsxs3(motion3.div, { className: "framer-17j7t5f", "data-framer-name": "Bottom", layoutDependency, layoutId: "gqeuS2taW", children: [/* @__PURE__ */ _jsx4(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx4(SmartComponentScopedContainer, { className: "framer-fi8qe0-container", "data-code-component-plugin-id": "api", "data-framer-name": "Tangle Line", isAuthoredByUser: true, layoutDependency, layoutId: "T1kZaLPe1-container", name: "Tangle Line", nodeId: "T1kZaLPe1", rendersWithMotion: true, scopeId: "jVz1ZKxyy", children: /* @__PURE__ */ _jsx4(TangleLine, { amplitude: 5, animate: true, columns: 8, dotColor: "var(--token-98b47b2c-a2ba-4b9d-a574-1c7b4cf985c0)", height: "100%", id: "T1kZaLPe1", layoutId: "T1kZaLPe1", lineColor: "var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4)", name: "Tangle Line", rows: 5, speed: 2.4, spread: 1, style: { height: "100%", width: "100%" }, width: "100%" }) }) }), /* @__PURE__ */ _jsxs3(motion3.div, { className: "framer-10ynydo", "data-framer-name": "Footnote", layoutDependency, layoutId: "SgmAsCpss", children: [/* @__PURE__ */ _jsx4(b9nZ1SP7E_default, { animated: true, className: "framer-1o1h7h9", layoutDependency, layoutId: "gEr4yL6CO", style: { "--1m973uw": "var(--token-f77fe6b4-0dc8-4eff-94c3-f229f8827cf3)", "--js9iwy": 1.8 } }), /* @__PURE__ */ _jsx4(RichTextWithBinaryDecode4k03oc, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion3.p, { className: "framer-styles-preset-yyr8jb", "data-styles-preset": "QKWDX7mkJ", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f77fe6b4-0dc8-4eff-94c3-f229f8827cf3))" }, children: "Humans approve, agents chase" }) }), className: "framer-4k03oc", fonts: ["Inter"], layoutDependency, layoutId: "dPtpPCRal", style: { "--extracted-r6o4lv": "var(--token-f77fe6b4-0dc8-4eff-94c3-f229f8827cf3)" }, verticalAlignment: "top", withExternalLayout: true })] })] })] }) }) }) });
});
var css6 = [".framer-zpNQh.framer-cyglol, .framer-zpNQh .framer-cyglol { display: block; }", ".framer-zpNQh.framer-1nu0mtv { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 28px; position: relative; width: 364px; }", ".framer-zpNQh .framer-178h0et { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }", ".framer-zpNQh .framer-17jjax7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px 0px 14px 0px; position: relative; width: 100%; }", ".framer-zpNQh .framer-1qid1g8, .framer-zpNQh .framer-59k45m, .framer-zpNQh .framer-4k03oc { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-zpNQh .framer-157o86t { flex: 1 0 0px; height: 1px; position: relative; width: 1px; }", ".framer-zpNQh .framer-cck58c, .framer-zpNQh .framer-d05my7 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }", ".framer-zpNQh .framer-17j7t5f { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 22px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }", ".framer-zpNQh .framer-fi8qe0-container { flex: none; height: 112px; position: relative; width: 100%; }", ".framer-zpNQh .framer-10ynydo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }", ".framer-zpNQh .framer-1o1h7h9 { flex: none; height: auto; position: relative; width: 15px; }", ".framer-zpNQh.framer-v-14zvumv .framer-17j7t5f, .framer-zpNQh.framer-v-kjz5gv .framer-17j7t5f { padding: 28px 0px 0px 0px; }", ".framer-zpNQh.framer-v-kjz5gv.framer-1nu0mtv { padding: 24px; }", ...css4, ...css5, ...css3, ...css2];
var FramerjVz1ZKxyy = withCSS2(Component2, css6, "framer-zpNQh");
var jVz1ZKxyy_default = FramerjVz1ZKxyy;
FramerjVz1ZKxyy.displayName = "Feature Card \xB7 Agent suite";
FramerjVz1ZKxyy.defaultProps = { height: 411, width: 364 };
addPropertyControls3(FramerjVz1ZKxyy, { variant: { options: ["SwDKpD9zG", "twgs9lLvC", "iRHHtev2E"], optionTitles: ["Default", "Tablet", "Phone"], title: "Variant", type: ControlType3.Enum }, ujUxuSVzr: { defaultValue: "Six agents. One straight line.", title: "Title", type: ControlType3.String }, onujUxuSVzrChange: { changes: "ujUxuSVzr", type: ControlType3.ChangeHandler }, EtJw_gSNn: { defaultValue: "Intake, routing, approvals, follow-ups, audit and reporting. Each one replaces a chase your team used to do by hand.", displayTextArea: true, title: "Description", type: ControlType3.String }, onEtJw_gSNnChange: { changes: "EtJw_gSNn", type: ControlType3.ChangeHandler } });
addFonts(FramerjVz1ZKxyy, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...TangleLineFonts, ...RouteFonts, ...getFontsFromSharedStyle(fonts3), ...getFontsFromSharedStyle(fonts4), ...getFontsFromSharedStyle(fonts2), ...getFontsFromSharedStyle(fonts)], { supportsExplicitInterCodegen: true });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "FramerjVz1ZKxyy", "slots": [], "annotations": { "framerContractVersion": "1", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"twgs9lLvC":{"layout":["fixed","auto"]},"iRHHtev2E":{"layout":["fixed","auto"]}}}', "framerDisplayContentsDiv": "false", "framerColorSyntax": "true", "framerAutoSizeImages": "true", "framerIntrinsicHeight": "411", "framerIntrinsicWidth": "364", "framerVariables": '{"ujUxuSVzr":"title","EtJw_gSNn":"description"}', "framerImmutableVariables": "true", "framerComponentViewportWidth": "true" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  jVz1ZKxyy_default as default
};
