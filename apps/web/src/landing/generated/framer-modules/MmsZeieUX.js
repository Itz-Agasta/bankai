// http-url:https://framerusercontent.com/modules/20er9fyop5cSWx3H2kW4/oTbAaFzvAuUMaT6Dxq3k/MmsZeieUX.js
import { jsx as _jsx3, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, getFonts, getFontsFromSharedStyle, Link, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCodeBoundaryForOverrides, withCSS as withCSS2 } from "unframer";
import { LayoutGroup, motion as motion2, MotionConfigContext } from "unframer";
import * as React2 from "react";
import { useRef as useRef2 } from "react";

// http-url:https://framerusercontent.com/modules/4G0pHPXdxDC0q34eFfFr/oq0PkaqnOfre09AZeL9M/gXjG4ReaI.js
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
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 14 0" fill="transparent" height="1px" id="h3fQSrHEV" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(5 12)" width="14px"/><path d="M 0 0 L 7 7 L 0 14" fill="transparent" height="14px" id="DAe82Eor1" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(12 5)" width="7px"/></svg>';
var getProps = ({ color, height, id, width, width1, ...props }) => {
  return { ...props, JEeZYcamG: width1 ?? props.JEeZYcamG ?? 2, P_DcoRcrY: color ?? props.P_DcoRcrY ?? "rgb(0, 0, 0)" };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className: className3, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps(props);
  const href = useSVGTemplate("1175957644", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-SYorz", className3), layoutId, ref, role: "presentation", style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-SYorz { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-SYorz");
Icon.displayName = "Arrow Right";
var gXjG4ReaI_default = Icon;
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

// http-url:https://framerusercontent.com/modules/vTxKWYeXhFyF870FydxH/oDupTyOcVuHi1QgBztuz/QKWDX7mkJ.js
import { fontStore } from "unframer";
fontStore.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", openType: true, source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css2 = [`.framer-rZaTj .framer-styles-preset-yyr8jb:not(.rich-text-wrapper), .framer-rZaTj .framer-styles-preset-yyr8jb.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'tnum' on; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`];
var className = "framer-rZaTj";

// http-url:https://framerusercontent.com/modules/TWe7jLeHGIurKy6YlTkV/K3SxUfuxlR9dlOOgiO5i/RKAmofH_1.js
import { fontStore as fontStore2 } from "unframer";
fontStore2.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css3 = ['.framer-pqjtK .framer-styles-preset-x0zwhv:not(.rich-text-wrapper), .framer-pqjtK .framer-styles-preset-x0zwhv.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.005em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }'];
var className2 = "framer-pqjtK";

// http-url:https://framerusercontent.com/modules/20er9fyop5cSWx3H2kW4/oTbAaFzvAuUMaT6Dxq3k/MmsZeieUX.js
var RichTextWithBinaryDecode60v0oh = withCodeBoundaryForOverrides(RichText, { nodeId: "a1rYEDseF", override: withBinaryDecode, scopeId: "MmsZeieUX" });
var RichTextWithBinaryDecode1454d9z = withCodeBoundaryForOverrides(RichText, { nodeId: "effoUpvEN", override: withBinaryDecode, scopeId: "MmsZeieUX" });
var ArrowRightFonts = getFonts(gXjG4ReaI_default);
var cycleOrder = ["yZMupdci0", "Jn6odyrhT", "CfyZ98jmI", "N2oczXmz3"];
var serializationHash = "framer-VvbxO";
var variantClassNames = { CfyZ98jmI: "framer-v-nq9lv1", Jn6odyrhT: "framer-v-ye9qtp", N2oczXmz3: "framer-v-1c7uwmi", yZMupdci0: "framer-v-1btc5vq" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React2.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React2.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx3(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Announcement Dark": "CfyZ98jmI", "Announcement Light": "N2oczXmz3", Dark: "Jn6odyrhT", Light: "yZMupdci0" };
var Variants = motion2.create(React2.Fragment);
var getProps2 = ({ height, id, index, label, link, width, ...props }) => {
  return { ...props, hWA428ws5: label ?? props.hWA428ws5 ?? "How it works", kHk4pyxpA: link ?? props.kHk4pyxpA, variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "yZMupdci0", vJFVBsCsf: index ?? props.vJFVBsCsf ?? "01" };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency) return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const fallbackRef = useRef2(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React2.useId();
  const { activeLocale, contentLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className3, layoutId, variant, vJFVBsCsf, hWA428ws5, kHk4pyxpA, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "yZMupdci0", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className, className2];
  const scopingClassNames = cx2(serializationHash, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (["CfyZ98jmI", "N2oczXmz3"].includes(baseVariant)) return true;
    return false;
  };
  return /* @__PURE__ */ _jsx3(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx3(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx3(Transition, { value: transition1, children: /* @__PURE__ */ _jsx3(Link, { motionChild: true, nodeId: "yZMupdci0", scopeId: "MmsZeieUX", ...addPropertyOverrides({ CfyZ98jmI: { href: kHk4pyxpA }, N2oczXmz3: { href: kHk4pyxpA } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs2(motion2.a, { ...restProps, ...gestureHandlers, className: `${cx2(scopingClassNames, "framer-1btc5vq", className3, classNames)} framer-t0qb73`, "data-border": true, "data-framer-name": "Light", layoutDependency, layoutId: "yZMupdci0", ref: refBinding, style: { "--border-bottom-width": "1px", "--border-color": "var(--token-f216c06d-3de7-41f5-841e-e2da02a555e5)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-283c79e1-b073-45b4-b133-a7313a5b517b)", borderBottomLeftRadius: 999, borderBottomRightRadius: 999, borderTopLeftRadius: 999, borderTopRightRadius: 999, ...style }, variants: { CfyZ98jmI: { "--border-color": "var(--token-18a2e6c0-9726-4634-80e6-ee6a6494d891)", backgroundColor: "var(--token-a1668c73-6388-4348-b78d-166e2844bd8a)" }, Jn6odyrhT: { "--border-color": "var(--token-18a2e6c0-9726-4634-80e6-ee6a6494d891)", backgroundColor: "var(--token-a1668c73-6388-4348-b78d-166e2844bd8a)" } }, ...addPropertyOverrides({ CfyZ98jmI: { "data-framer-name": "Announcement Dark" }, Jn6odyrhT: { "data-framer-name": "Dark" }, N2oczXmz3: { "data-framer-name": "Announcement Light" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx3(motion2.div, { className: "framer-bwrqgh", "data-framer-name": "Index", layoutDependency, layoutId: "qS857qS5J", style: { backgroundColor: "var(--token-430779c6-3a80-4ba3-bc4f-f1daaa8749d8)", borderBottomLeftRadius: 999, borderBottomRightRadius: 999, borderTopLeftRadius: 999, borderTopRightRadius: 999 }, variants: { Jn6odyrhT: { backgroundColor: "var(--token-12e38823-8fd2-4535-8630-3bc8ce9ca93e)" } }, children: /* @__PURE__ */ _jsx3(RichTextWithBinaryDecode60v0oh, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx3(React2.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-yyr8jb", "data-styles-preset": "QKWDX7mkJ", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-acee083a-1aab-41ae-95ff-3395896f2450))" }, children: "01" }) }), className: "framer-60v0oh", fonts: ["Inter"], layoutDependency, layoutId: "a1rYEDseF", style: { "--extracted-r6o4lv": "var(--token-acee083a-1aab-41ae-95ff-3395896f2450)" }, text: vJFVBsCsf, variants: { Jn6odyrhT: { "--extracted-r6o4lv": "var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4)" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ Jn6odyrhT: { children: /* @__PURE__ */ _jsx3(React2.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-yyr8jb", "data-styles-preset": "QKWDX7mkJ", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-1e7a9b76-1614-4a81-99b1-20d804675bf4))" }, children: "01" }) }) } }, baseVariant, gestureVariant) }) }), /* @__PURE__ */ _jsx3(RichTextWithBinaryDecode1454d9z, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx3(React2.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-x0zwhv", "data-styles-preset": "RKAmofH_1", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65))" }, children: "How it works" }) }), className: "framer-1454d9z", fonts: ["Inter"], layoutDependency, layoutId: "effoUpvEN", style: { "--extracted-r6o4lv": "var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65)" }, text: hWA428ws5, variants: { CfyZ98jmI: { "--extracted-r6o4lv": "var(--token-b8b8c5e4-3d80-4ec7-b34c-f4d9619f245e)" }, Jn6odyrhT: { "--extracted-r6o4lv": "var(--token-283c79e1-b073-45b4-b133-a7313a5b517b)" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ CfyZ98jmI: { children: /* @__PURE__ */ _jsx3(React2.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-x0zwhv", "data-styles-preset": "RKAmofH_1", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-b8b8c5e4-3d80-4ec7-b34c-f4d9619f245e))" }, children: "How it works" }) }) }, Jn6odyrhT: { children: /* @__PURE__ */ _jsx3(React2.Fragment, { children: /* @__PURE__ */ _jsx3(motion2.p, { className: "framer-styles-preset-x0zwhv", "data-styles-preset": "RKAmofH_1", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-283c79e1-b073-45b4-b133-a7313a5b517b))" }, children: "How it works" }) }) } }, baseVariant, gestureVariant) }), isDisplayed() && /* @__PURE__ */ _jsx3(gXjG4ReaI_default, { animated: true, className: "framer-1kevkq7", layoutDependency, layoutId: "R6EudQLe4", style: { "--1m973uw": "var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1)", "--js9iwy": 2 }, variants: { CfyZ98jmI: { "--1m973uw": "var(--token-b8b8c5e4-3d80-4ec7-b34c-f4d9619f245e)" } } })] }) }) }) }) });
});
var css4 = [".framer-VvbxO.framer-t0qb73, .framer-VvbxO .framer-t0qb73 { display: block; }", ".framer-VvbxO.framer-1btc5vq { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 6px 14px 6px 6px; position: relative; width: min-content; }", ".framer-VvbxO .framer-bwrqgh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 22px; justify-content: center; padding: 0px 8px 0px 8px; position: relative; width: min-content; }", ".framer-VvbxO .framer-60v0oh, .framer-VvbxO .framer-1454d9z { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-VvbxO .framer-1kevkq7 { flex: none; height: auto; position: relative; width: 14px; }", ".framer-VvbxO.framer-v-nq9lv1.framer-1btc5vq, .framer-VvbxO.framer-v-1c7uwmi.framer-1btc5vq { text-decoration: none; }", ".framer-VvbxO.framer-v-nq9lv1 .framer-bwrqgh, .framer-VvbxO.framer-v-1c7uwmi .framer-bwrqgh { height: min-content; padding: 4px 8px 4px 8px; }", ...css2, ...css3, '.framer-VvbxO[data-border="true"]::after, .framer-VvbxO [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramerMmsZeieUX = withCSS2(Component2, css4, "framer-VvbxO");
var MmsZeieUX_default = FramerMmsZeieUX;
FramerMmsZeieUX.displayName = "Section Badge";
FramerMmsZeieUX.defaultProps = { height: 34, width: 140 };
addPropertyControls2(FramerMmsZeieUX, { variant: { options: ["yZMupdci0", "Jn6odyrhT", "CfyZ98jmI", "N2oczXmz3"], optionTitles: ["Light", "Dark", "Announcement Dark", "Announcement Light"], title: "Variant", type: ControlType2.Enum }, vJFVBsCsf: { defaultValue: "01", title: "Index", type: ControlType2.String }, onvJFVBsCsfChange: { changes: "vJFVBsCsf", type: ControlType2.ChangeHandler }, hWA428ws5: { defaultValue: "How it works", title: "Label", type: ControlType2.String }, onhWA428ws5Change: { changes: "hWA428ws5", type: ControlType2.ChangeHandler }, kHk4pyxpA: { title: "Link", type: ControlType2.Link } });
addFonts(FramerMmsZeieUX, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...ArrowRightFonts, ...getFontsFromSharedStyle(fonts), ...getFontsFromSharedStyle(fonts2)], { supportsExplicitInterCodegen: true });
var __FramerMetadata__ = { "exports": { "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "default": { "type": "reactComponent", "name": "FramerMmsZeieUX", "slots": [], "annotations": { "framerVariables": '{"vJFVBsCsf":"index","hWA428ws5":"label","kHk4pyxpA":"link"}', "framerIntrinsicWidth": "140", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["auto","auto"]},"Jn6odyrhT":{"layout":["auto","auto"]},"CfyZ98jmI":{"layout":["auto","auto"]},"N2oczXmz3":{"layout":["auto","auto"]}}}', "framerContractVersion": "1", "framerIntrinsicHeight": "34", "framerDisplayContentsDiv": "false", "framerAutoSizeImages": "true", "framerImmutableVariables": "true", "framerComponentViewportWidth": "true", "framerColorSyntax": "true" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  MmsZeieUX_default as default
};
