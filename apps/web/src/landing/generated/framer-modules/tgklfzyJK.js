// http-url:https://framerusercontent.com/modules/9TAzrHaZ1YpFMRdBg032/c7iSm0coJMV5yxC5sizM/tgklfzyJK.js
import { jsx as _jsx4, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, getFonts, getFontsFromSharedStyle, getLoadingLazyAtYPosition, Image as Image1, Link, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCodeBoundaryForOverrides, withCSS as withCSS2 } from "unframer";
import { LayoutGroup, motion as motion2, MotionConfigContext } from "unframer";
import * as React2 from "react";
import { useRef as useRef3 } from "react";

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
  const { style, className: className4, layoutId, variant, P_DcoRcrY, JEeZYcamG, ...restProps } = getProps(props);
  const href = useSVGTemplate("1175957644", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-SYorz", className4), layoutId, ref, role: "presentation", style: { "--1m973uw": P_DcoRcrY, "--js9iwy": JEeZYcamG, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-SYorz { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-SYorz");
Icon.displayName = "Arrow Right";
var gXjG4ReaI_default = Icon;
addPropertyControls(Icon, { P_DcoRcrY: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType.Color }, JEeZYcamG: { defaultValue: 2, displayStepper: true, hidden: false, max: 16, min: 1, title: "Width", type: ControlType.Number } });

// http-url:https://framerusercontent.com/modules/OCUFdNjQRt7e9EconYmO/blTAalsRrmU96F6Jd6RL/AsciiResolve.js
import { jsx as _jsx2, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { forwardRef as forwardRef3, useCallback, useEffect, useRef, useState } from "react";
import { useIsStaticRenderer } from "unframer";
var DURATION_MS = 2200;
var GROUND_TOKEN = "--token-c8e9db9b-6178-4140-bfab-a5f548f0f747";
var GROUND_FALLBACK = "#1A1816";
var GROUND = `var(${GROUND_TOKEN}, ${GROUND_FALLBACK})`;
function groundColor(el) {
  return getComputedStyle(el).getPropertyValue(GROUND_TOKEN).trim() || GROUND_FALLBACK;
}
var FONT_FAMILY = '"DM Mono", ui-monospace, monospace';
var FONT_WEIGHT = 500;
var BASE_WIDTH = 320;
var CHAR_START = 12;
var CHAR_END = 5;
var CHAR_ASPECT = 0.62;
var PHOTO_FROM = 0.45;
var SAMPLE_WIDTH = 320;
var MAX_PIXELS = 24e5;
var FALLBACK_MS = 4e3;
var COVER_CLASS = "ascii-resolve-cover";
var COVER_CSS = `@keyframes ascii-resolve-fallback{to{opacity:0;visibility:hidden}}
.${COVER_CLASS}{position:absolute;inset:0;border-radius:inherit;background:${GROUND};pointer-events:none;z-index:1;animation:ascii-resolve-fallback .6s ${FALLBACK_MS}ms forwards}
@media (prefers-reduced-motion: reduce){.${COVER_CLASS}{display:none}}`;
var easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
var smoothstep = (x) => x * x * (3 - 2 * x);
function bit(col, row) {
  let h = Math.imul(col, 374761393) + Math.imul(row, 668265263) | 0;
  h = Math.imul(h ^ h >>> 13, 1274126177);
  h ^= h >>> 16;
  return h & 1 ? "1" : "0";
}
function fraction(value) {
  if (typeof value === "number") return value > 1 ? value / 100 : value;
  if (typeof value === "string" && value.trim().endsWith("%")) return parseFloat(value) / 100;
  return 0.5;
}
function sourceOf(props) {
  const bg = props.background;
  if (!bg || typeof bg !== "object" || typeof bg.src !== "string" || !bg.src) return null;
  return { src: bg.src, fit: bg.fit || "fill", x: fraction(bg.positionX), y: fraction(bg.positionY) };
}
function sampleUrl(src) {
  try {
    const url = new URL(src, typeof window !== "undefined" ? window.location.href : void 0);
    if (url.hostname.endsWith("framerusercontent.com")) url.searchParams.set("scale-down-to", "384");
    return url.toString();
  } catch {
    return src;
  }
}
function placement(iw, ih, w, h, source) {
  if (source.fit === "stretch") return { dx: 0, dy: 0, dw: w, dh: h };
  const scale = source.fit === "fit" ? Math.min(w / iw, h / ih) : Math.max(w / iw, h / ih);
  const dw = iw * scale;
  const dh = ih * scale;
  return { dx: (w - dw) * source.x, dy: (h - dh) * source.y, dw, dh };
}
function assignRef(ref, value) {
  if (typeof ref === "function") ref(value);
  else if (ref && typeof ref === "object") ref.current = value;
}
function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}
function withAsciiResolve(Component3) {
  return /* @__PURE__ */ forwardRef3((props, ref) => {
    const isStatic = useIsStaticRenderer();
    const source = sourceOf(props);
    const host = useRef(null);
    const canvas = useRef(null);
    const [phase, setPhase] = useState("cover");
    const setRefs = useCallback((el) => {
      host.current = el;
      assignRef(ref, el);
    }, [ref]);
    useEffect(() => {
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (isStatic || reduce || !source) {
        setPhase("off");
        return;
      }
      setPhase("active");
    }, [isStatic, source?.src]);
    useEffect(() => {
      if (phase !== "active" || !source) return;
      const el = host.current;
      const cv = canvas.current;
      if (!el || !cv) return;
      const ground = groundColor(el);
      let cancelled = false;
      let frame = 0;
      let observer = null;
      const ctx = cv.getContext("2d");
      if (!ctx) {
        setPhase("off");
        return;
      }
      const run = async () => {
        let sample;
        try {
          sample = await loadImage(sampleUrl(source.src));
        } catch {
          if (!cancelled) setPhase("off");
          return;
        }
        await document.fonts?.load(`${FONT_WEIGHT} ${CHAR_START}px ${FONT_FAMILY}`).catch(() => []);
        if (cancelled) return;
        const w = el.clientWidth;
        const h = el.clientHeight;
        if (!w || !h) {
          setPhase("off");
          return;
        }
        const sw = SAMPLE_WIDTH;
        const sh = Math.max(1, Math.round(SAMPLE_WIDTH * h / w));
        const sc = document.createElement("canvas");
        sc.width = sw;
        sc.height = sh;
        const sctx = sc.getContext("2d");
        if (!sctx) return setPhase("off");
        sctx.fillStyle = ground;
        sctx.fillRect(0, 0, sw, sh);
        const sp = placement(sample.naturalWidth, sample.naturalHeight, sw, sh, source);
        sctx.drawImage(sample, sp.dx, sp.dy, sp.dw, sp.dh);
        let px;
        try {
          px = sctx.getImageData(0, 0, sw, sh).data;
        } catch {
          return setPhase("off");
        }
        const at = (x, y) => {
          const ix = Math.min(sw - 1, Math.max(0, x * sw / w | 0));
          const iy = Math.min(sh - 1, Math.max(0, y * sh / h | 0));
          return (iy * sw + ix) * 4;
        };
        let dpr = Math.min(2, window.devicePixelRatio || 1);
        if (w * h * dpr * dpr > MAX_PIXELS) dpr = Math.sqrt(MAX_PIXELS / (w * h));
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        const glyphs = document.createElement("canvas");
        glyphs.width = cv.width;
        glyphs.height = cv.height;
        const gctx = glyphs.getContext("2d");
        const colours = document.createElement("canvas");
        const cctx = colours.getContext("2d");
        if (!gctx || !cctx) return setPhase("off");
        const unit = w / BASE_WIDTH;
        const digitWidth = (cs) => {
          gctx.font = `${FONT_WEIGHT} ${cs}px ${FONT_FAMILY}`;
          return gctx.measureText("0").width || cs * CHAR_ASPECT;
        };
        const minCs = CHAR_END * unit;
        const maxLeft = Math.ceil(w / 2 / digitWidth(minCs)) + 1;
        const maxTop = Math.ceil(h / 2 / minCs) + 1;
        const maxCols = maxLeft * 2;
        const maxRows = maxTop * 2;
        const rowText = [];
        for (let r = -maxTop; r < maxTop; r++) {
          let text = "";
          for (let c = -maxLeft; c < maxLeft; c++) text += bit(c, r);
          rowText.push(text);
        }
        colours.width = maxCols;
        colours.height = maxRows;
        const cells = cctx.createImageData(maxCols, maxRows);
        const data = cells.data;
        const drawDigits = (size) => {
          const cs = size * unit;
          gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          gctx.globalCompositeOperation = "source-over";
          gctx.clearRect(0, 0, w, h);
          const step = digitWidth(cs);
          gctx.textBaseline = "top";
          gctx.fillStyle = "#fff";
          const left = Math.min(maxLeft, Math.ceil(w / 2 / step));
          const top = Math.min(maxTop, Math.ceil(h / 2 / cs));
          const cols = left * 2;
          const rows = top * 2;
          const x0 = w / 2 - left * step;
          const y0 = h / 2 - top * cs;
          for (let r = 0; r < rows; r++) {
            const text = rowText[maxTop - top + r];
            gctx.fillText(text.substring(maxLeft - left, maxLeft - left + cols), x0, y0 + r * cs);
          }
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const i = at(x0 + c * step, y0 + r * cs);
              const o = (r * maxCols + c) * 4;
              data[o] = px[i];
              data[o + 1] = px[i + 1];
              data[o + 2] = px[i + 2];
              data[o + 3] = 255;
            }
          }
          cctx.putImageData(cells, 0, 0, 0, 0, cols, rows);
          gctx.globalCompositeOperation = "source-in";
          gctx.imageSmoothingEnabled = false;
          gctx.drawImage(colours, 0, 0, cols, rows, x0, y0, cols * step, rows * cs);
          gctx.globalCompositeOperation = "source-over";
        };
        let ownReady = null;
        const decodeOwn = () => {
          const own = el.querySelector("img");
          if (!own || ownReady) return;
          const ready = () => {
            if (own.naturalWidth > 0) ownReady = own;
          };
          if (typeof own.decode === "function") own.decode().then(ready, () => {
          });
          else if (own.complete) ready();
          else own.addEventListener("load", ready, { once: true });
        };
        const photo = () => ownReady || sample;
        let scaled = null;
        let scaledFrom = null;
        const scaledPhoto = () => {
          const img = photo();
          if (scaledFrom !== img) {
            const c = scaled || document.createElement("canvas");
            c.width = cv.width;
            c.height = cv.height;
            const pc = c.getContext("2d");
            if (!pc) return null;
            const p = placement(img.naturalWidth, img.naturalHeight, w, h, source);
            pc.setTransform(dpr, 0, 0, dpr, 0, 0);
            pc.drawImage(img, p.dx, p.dy, p.dw, p.dh);
            scaled = c;
            scaledFrom = img;
          }
          return scaled;
        };
        const paint = (t) => {
          drawDigits(CHAR_START - easeInOut(t) * (CHAR_START - CHAR_END));
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalAlpha = 1;
          ctx.fillStyle = ground;
          ctx.fillRect(0, 0, cv.width, cv.height);
          ctx.drawImage(glyphs, 0, 0);
          if (t > PHOTO_FROM) {
            const a = (t - PHOTO_FROM) / (1 - PHOTO_FROM);
            const img = scaledPhoto();
            if (img) {
              ctx.globalAlpha = smoothstep(a);
              ctx.drawImage(img, 0, 0);
              ctx.globalAlpha = 1;
            }
          }
        };
        paint(0);
        const finish = () => {
          const own = el.querySelector("img");
          if (!own || own.complete && own.naturalWidth > 0) return setPhase("off");
          const done = () => !cancelled && setPhase("off");
          own.addEventListener("load", done, { once: true });
          own.addEventListener("error", done, { once: true });
          window.setTimeout(done, 3e3);
        };
        const play = () => {
          decodeOwn();
          let start = 0;
          const tick = (now) => {
            if (cancelled) return;
            if (!start) start = now;
            const t = Math.min(1, (now - start) / DURATION_MS);
            paint(t);
            if (t < 1) frame = requestAnimationFrame(tick);
            else finish();
          };
          frame = requestAnimationFrame(tick);
        };
        observer = new IntersectionObserver((entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            play();
          }
        }, { threshold: 0.15 });
        observer.observe(el);
      };
      run();
      return () => {
        cancelled = true;
        observer?.disconnect();
        cancelAnimationFrame(frame);
      };
    }, [phase, source?.src]);
    const overlayStyle = { position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "inherit", background: GROUND, pointerEvents: "none", zIndex: 1, display: "block" };
    let overlay = null;
    if (source && phase === "cover") {
      overlay = /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx2("style", { children: COVER_CSS }), /* @__PURE__ */ _jsx2("div", { className: COVER_CLASS, "aria-hidden": "true" })] });
    } else if (phase === "active") {
      overlay = /* @__PURE__ */ _jsx2("canvas", { ref: canvas, "aria-hidden": "true", style: overlayStyle });
    }
    return /* @__PURE__ */ _jsxs(Component3, { ...props, ref: setRefs, children: [props.children, overlay] });
  });
}

// http-url:https://framerusercontent.com/modules/t4xZLbLReEBVDsv0LdSv/2lunlD2BaPfTSSb04YSu/BinaryDecode.js
import { jsx as _jsx3, jsxs as _jsxs2, Fragment as _Fragment2 } from "react/jsx-runtime";
import { forwardRef as forwardRef4, useCallback as useCallback2, useEffect as useEffect2, useLayoutEffect, useRef as useRef2, useState as useState2 } from "react";
import { useIsStaticRenderer as useIsStaticRenderer2 } from "unframer";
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
var FALLBACK_MS2 = 3500;
var FALLBACK_CSS = "@keyframes binary-decode-fallback{to{-webkit-text-fill-color:currentcolor}}";
var useIsoLayoutEffect = typeof window === "undefined" ? useEffect2 : useLayoutEffect;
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
      const bit2 = document.createElement("span");
      Object.assign(bit2.style, { position: "absolute", left: "0", right: "0", top: "0", display: "flex", justifyContent: "center", whiteSpace: "pre", textTransform: "none", fontFamily: BIT_FONT, fontVariantNumeric: "tabular-nums", opacity: String(BIT_OPACITY), transition: `opacity ${Math.round(SETTLE_MS * 0.6)}ms ${EASE}` });
      cell.append(letter, bit2);
      fragment.append(cell);
      if (!first) first = cell;
      bits.push(bit2);
      cells.push({ letter, bit: bit2, at: 0, next: 0, on: false });
    }
    node.replaceWith(fragment);
    if (first) {
      const height = `${first.offsetHeight}px`;
      for (const bit2 of bits) bit2.style.lineHeight = height;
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
  return /* @__PURE__ */ forwardRef4((props, ref) => {
    const isStatic = useIsStaticRenderer2();
    const root = useRef2(null);
    const [phase, setPhase] = useState2("ssr");
    const decoding = useRef2(null);
    const inView = useRef2(false);
    const focused = useRef2(false);
    const decoded = useRef2(false);
    const lastText = useRef2(null);
    const setRefs = useCallback2((el) => {
      root.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    }, [ref]);
    const run = useCallback2((held) => {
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
    useEffect2(() => {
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
    if (isStatic) return /* @__PURE__ */ _jsx3(Component3, { ...props, ref });
    const style = phase === "shown" ? props.style : { ...props.style, WebkitTextFillColor: "transparent", ...phase === "ssr" ? { animation: `binary-decode-fallback 0s ${FALLBACK_MS2}ms forwards` } : {} };
    return /* @__PURE__ */ _jsxs2(_Fragment2, { children: [phase === "ssr" && /* @__PURE__ */ _jsx3("style", { children: FALLBACK_CSS }), /* @__PURE__ */ _jsx3(Component3, { ...props, ref: setRefs, style })] });
  });
}

// http-url:https://framerusercontent.com/modules/DRCDtG9cqzBsVY1VCvG5/xC1kSxOTPb7GzVnYe7fJ/C3R0fAQPm.js
import { fontStore } from "unframer";
fontStore.loadFonts(["Inter-Medium", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css2 = ['.framer-ermpU .framer-styles-preset-1y2n2cr:not(.rich-text-wrapper), .framer-ermpU .framer-styles-preset-1y2n2cr.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.015em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }', '@media (max-width: 1439px) and (min-width: 1200px) { .framer-ermpU .framer-styles-preset-1y2n2cr:not(.rich-text-wrapper), .framer-ermpU .framer-styles-preset-1y2n2cr.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.015em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }', '@media (max-width: 1199px) and (min-width: 810px) { .framer-ermpU .framer-styles-preset-1y2n2cr:not(.rich-text-wrapper), .framer-ermpU .framer-styles-preset-1y2n2cr.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 19px; --framer-font-style: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.015em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }', '@media (max-width: 809px) and (min-width: 0px) { .framer-ermpU .framer-styles-preset-1y2n2cr:not(.rich-text-wrapper), .framer-ermpU .framer-styles-preset-1y2n2cr.rich-text-wrapper h3 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.015em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }'];
var className = "framer-ermpU";

// http-url:https://framerusercontent.com/modules/ehfJjAfUyE9iP5PRrHH0/Xfk8on5kNv200DdqPCgn/IGKD1z8wk.js
import { fontStore as fontStore2 } from "unframer";
fontStore2.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css3 = ['.framer-K21AD .framer-styles-preset-1jagcd7:not(.rich-text-wrapper), .framer-K21AD .framer-styles-preset-1jagcd7.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.01em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }'];
var className2 = "framer-K21AD";

// http-url:https://framerusercontent.com/modules/62pZibzI7rX9hBigAJiw/wcsuNkyuezUM8V7o9ckQ/ytgdpgAOX.js
import { fontStore as fontStore3 } from "unframer";
fontStore3.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "italic", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css4 = ['.framer-irLLf .framer-styles-preset-1fkwacr:not(.rich-text-wrapper), .framer-irLLf .framer-styles-preset-1fkwacr.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 12px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }'];
var className3 = "framer-irLLf";

// http-url:https://framerusercontent.com/modules/9TAzrHaZ1YpFMRdBg032/c7iSm0coJMV5yxC5sizM/tgklfzyJK.js
var Image1WithAsciiResolve1qc4715 = withCodeBoundaryForOverrides(Image1, { nodeId: "oJOwlhT9m", override: withAsciiResolve, scopeId: "tgklfzyJK" });
var RichTextWithBinaryDecode11xnval = withCodeBoundaryForOverrides(RichText, { nodeId: "i1G3Lhb3u", override: withBinaryDecode, scopeId: "tgklfzyJK" });
var RichTextWithBinaryDecode1yuth1f = withCodeBoundaryForOverrides(RichText, { nodeId: "JVlzMtJW5", override: withBinaryDecode, scopeId: "tgklfzyJK" });
var ArrowRightFonts = getFonts(gXjG4ReaI_default);
var enabledGestures = { JxG3tuiI4: { hover: true }, nsYn8mVpN: { hover: true } };
var cycleOrder = ["JxG3tuiI4", "nsYn8mVpN"];
var serializationHash = "framer-pkOXx";
var variantClassNames = { JxG3tuiI4: "framer-v-1cezamy", nsYn8mVpN: "framer-v-1nutse5" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { delay: 0, duration: 0.45, ease: [0.22, 1, 0.36, 1], type: "tween" };
var toResponsiveImage = (value) => {
  if (typeof value === "object" && value !== null && typeof value.src === "string") {
    return value;
  }
  return typeof value === "string" ? { src: value } : void 0;
};
var Transition = ({ value, children }) => {
  const config = React2.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React2.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx4(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { Default: "JxG3tuiI4", Phone: "nsYn8mVpN" };
var Variants = motion2.create(React2.Fragment);
var getProps2 = ({ category, cover, height, id, link, linkLabel, readTime, title, width, ...props }) => {
  return { ...props, CLp9IxAcY: cover ?? props.CLp9IxAcY ?? { pixelHeight: 2338, pixelWidth: 3500, src: "https://framerusercontent.com/images/AouqzygzBnHqrtNfi66D1M9avg.jpg?width=3500&height=2338", srcSet: "https://framerusercontent.com/images/AouqzygzBnHqrtNfi66D1M9avg.jpg?scale-down-to=512&width=3500&height=2338 512w,https://framerusercontent.com/images/AouqzygzBnHqrtNfi66D1M9avg.jpg?scale-down-to=1024&width=3500&height=2338 1024w,https://framerusercontent.com/images/AouqzygzBnHqrtNfi66D1M9avg.jpg?scale-down-to=2048&width=3500&height=2338 2048w,https://framerusercontent.com/images/AouqzygzBnHqrtNfi66D1M9avg.jpg?width=3500&height=2338 3500w" }, EBhlwJhrZ: title ?? props.EBhlwJhrZ ?? "The anatomy of a request that never needed a meeting", L618rsERE: readTime ?? props.L618rsERE ?? "6 min read", oecdcCGKp: category ?? props.oecdcCGKp ?? "Field notes", variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "JxG3tuiI4", VLtQjMgz0: linkLabel ?? props.VLtQjMgz0 ?? "Read article", YjX5de5xc: link ?? props.YjX5de5xc };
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
  const { style, className: className4, layoutId, variant, YjX5de5xc, CLp9IxAcY, oecdcCGKp, L618rsERE, EBhlwJhrZ, VLtQjMgz0, ...restProps } = getProps2(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "JxG3tuiI4", enabledGestures, ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className3, className, className2];
  const scopingClassNames = cx2(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx4(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx4(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx4(Transition, { value: transition1, children: /* @__PURE__ */ _jsx4(Link, { href: YjX5de5xc, motionChild: true, nodeId: "JxG3tuiI4", scopeId: "tgklfzyJK", children: /* @__PURE__ */ _jsxs3(motion2.a, { ...restProps, ...gestureHandlers, className: `${cx2(scopingClassNames, "framer-1cezamy", className4, classNames)} framer-1lnxn3`, "data-border": true, "data-framer-name": "Default", layoutDependency, layoutId: "JxG3tuiI4", ref: refBinding, style: { "--border-bottom-width": "1px", "--border-color": "var(--token-f7972858-448b-44cc-8956-459d50ce82ec)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backgroundColor: "var(--token-283c79e1-b073-45b4-b133-a7313a5b517b)", borderBottomLeftRadius: 20, borderBottomRightRadius: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, ...style }, ...addPropertyOverrides({ "JxG3tuiI4-hover": { "data-framer-name": void 0 }, "nsYn8mVpN-hover": { "data-framer-name": void 0 }, nsYn8mVpN: { "data-framer-name": "Phone" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx4(motion2.div, { className: "framer-1krik5j", "data-framer-name": "Cover Mask", layoutDependency, layoutId: "bSwHoQD6y", style: { borderBottomLeftRadius: 16, borderBottomRightRadius: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16 }, children: /* @__PURE__ */ _jsx4(Image1WithAsciiResolve1qc4715, { background: { alt: "", fit: "fill", loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 10), pixelHeight: 2338, pixelWidth: 3500, sizes: `calc(${componentViewport?.width || "100vw"} - 20px)`, ...toResponsiveImage(CLp9IxAcY), ...{ positionX: "center", positionY: "center" } }, className: "framer-1qc4715", "data-framer-name": "Cover", layoutDependency, layoutId: "oJOwlhT9m", style: { borderBottomLeftRadius: 16, borderBottomRightRadius: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, filter: "contrast(1.05) grayscale(1)", scale: 1, WebkitFilter: "contrast(1.05) grayscale(1)" }, variants: { "JxG3tuiI4-hover": { scale: 1.05 }, "nsYn8mVpN-hover": { scale: 1.05 } } }) }), /* @__PURE__ */ _jsxs3(motion2.div, { className: "framer-a7ncsb", "data-framer-name": "Body", layoutDependency, layoutId: "jx4yOjpLs", children: [/* @__PURE__ */ _jsxs3(motion2.div, { className: "framer-itn2yh", "data-framer-name": "Meta", layoutDependency, layoutId: "HALPaMPze", children: [/* @__PURE__ */ _jsx4(RichTextWithBinaryDecode11xnval, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion2.p, { className: "framer-styles-preset-1fkwacr", "data-styles-preset": "ytgdpgAOX", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1))" }, children: "Field notes" }) }), className: "framer-11xnval", fonts: ["Inter"], layoutDependency, layoutId: "i1G3Lhb3u", style: { "--extracted-r6o4lv": "var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1)" }, text: oecdcCGKp, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx4(RichTextWithBinaryDecode1yuth1f, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion2.p, { className: "framer-styles-preset-1fkwacr", "data-styles-preset": "ytgdpgAOX", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1))" }, children: "Read Time" }) }), className: "framer-1yuth1f", fonts: ["Inter"], layoutDependency, layoutId: "JVlzMtJW5", style: { "--extracted-r6o4lv": "var(--token-65294ffc-4cf3-4f13-b704-d0b1616fcbd1)" }, text: L618rsERE, verticalAlignment: "top", withExternalLayout: true })] }), /* @__PURE__ */ _jsx4(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion2.h3, { className: "framer-styles-preset-1y2n2cr", "data-styles-preset": "C3R0fAQPm", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-a0htzi, var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65))" }, children: "Title" }) }), className: "framer-u9abp0", fonts: ["Inter"], layoutDependency, layoutId: "rJOxrUNyC", style: { "--extracted-a0htzi": "var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65)" }, text: EBhlwJhrZ, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsxs3(motion2.div, { className: "framer-11uy3vi", "data-framer-name": "Read", layoutDependency, layoutId: "BO_FilOvM", children: [/* @__PURE__ */ _jsx4(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx4(React2.Fragment, { children: /* @__PURE__ */ _jsx4(motion2.p, { className: "framer-styles-preset-1jagcd7", "data-styles-preset": "IGKD1z8wk", dir: "auto", style: { "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65))" }, children: "Link Label" }) }), className: "framer-1yy35ux", fonts: ["Inter"], layoutDependency, layoutId: "Ia0VkNVee", style: { "--extracted-r6o4lv": "var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65)" }, text: VLtQjMgz0, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx4(gXjG4ReaI_default, { animated: true, className: "framer-1gqf7j4", layoutDependency, layoutId: "HgeIhRdxD", style: { "--1m973uw": "var(--token-a31529b9-c001-4dec-b947-668c7ddc9e65)", "--js9iwy": 2 } })] })] })] }) }) }) }) });
});
var css5 = [".framer-pkOXx.framer-1lnxn3, .framer-pkOXx .framer-1lnxn3 { display: block; }", ".framer-pkOXx.framer-1cezamy { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 10px 10px 0px 10px; position: relative; text-decoration: none; width: 364px; will-change: var(--framer-will-change-override, transform); }", ".framer-pkOXx .framer-1krik5j { flex: none; height: 230px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }", ".framer-pkOXx .framer-1qc4715 { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }", ".framer-pkOXx .framer-a7ncsb { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; padding: 16px 12px 24px 12px; position: relative; width: 100%; }", ".framer-pkOXx .framer-itn2yh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }", ".framer-pkOXx .framer-11xnval, .framer-pkOXx .framer-1yuth1f, .framer-pkOXx .framer-1yy35ux { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", ".framer-pkOXx .framer-u9abp0 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }", ".framer-pkOXx .framer-11uy3vi { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }", ".framer-pkOXx .framer-1gqf7j4 { flex: none; height: auto; position: relative; width: 15px; }", ".framer-pkOXx.framer-v-1nutse5 .framer-1krik5j { height: 200px; }", ...css4, ...css2, ...css3, '.framer-pkOXx[data-border="true"]::after, .framer-pkOXx [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }'];
var FramertgklfzyJK = withCSS2(Component2, css5, "framer-pkOXx");
var tgklfzyJK_default = FramertgklfzyJK;
FramertgklfzyJK.displayName = "Field Note Card";
FramertgklfzyJK.defaultProps = { height: 391, width: 364 };
addPropertyControls2(FramertgklfzyJK, { variant: { options: ["JxG3tuiI4", "nsYn8mVpN"], optionTitles: ["Default", "Phone"], title: "Variant", type: ControlType2.Enum }, YjX5de5xc: { title: "Link", type: ControlType2.Link }, CLp9IxAcY: { __defaultAssetReference: "data:framer/asset-reference,AouqzygzBnHqrtNfi66D1M9avg.jpg?originalFilename=photo-1449247666642-264389f5f5b1%3Fcrop%3Dentropy%26cs%3Dsrgb%26fm%3Djpg%26ixlib%3Drb-4.1.jpg&width=3500&height=2338", title: "Cover", type: ControlType2.ResponsiveImage }, oecdcCGKp: { defaultValue: "Field notes", title: "Category", type: ControlType2.String }, onoecdcCGKpChange: { changes: "oecdcCGKp", type: ControlType2.ChangeHandler }, L618rsERE: { defaultValue: "6 min read", title: "Read Time", type: ControlType2.String }, onL618rsEREChange: { changes: "L618rsERE", type: ControlType2.ChangeHandler }, EBhlwJhrZ: { defaultValue: "The anatomy of a request that never needed a meeting", title: "Title", type: ControlType2.String }, onEBhlwJhrZChange: { changes: "EBhlwJhrZ", type: ControlType2.ChangeHandler }, VLtQjMgz0: { defaultValue: "Read article", title: "Link Label", type: ControlType2.String }, onVLtQjMgz0Change: { changes: "VLtQjMgz0", type: ControlType2.ChangeHandler } });
addFonts(FramertgklfzyJK, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...ArrowRightFonts, ...getFontsFromSharedStyle(fonts3), ...getFontsFromSharedStyle(fonts), ...getFontsFromSharedStyle(fonts2)], { supportsExplicitInterCodegen: true });
var __FramerMetadata__ = { "exports": { "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "default": { "type": "reactComponent", "name": "FramertgklfzyJK", "slots": [], "annotations": { "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"nsYn8mVpN":{"layout":["fixed","auto"]},"IO6TH2fae":{"layout":["fixed","auto"]},"DZnIowtOI":{"layout":["fixed","auto"]}}}', "framerContractVersion": "1", "framerComponentViewportWidth": "true", "framerImmutableVariables": "true", "framerColorSyntax": "true", "framerIntrinsicHeight": "391", "framerIntrinsicWidth": "364", "framerDisplayContentsDiv": "false", "framerAutoSizeImages": "true", "framerVariables": '{"YjX5de5xc":"link","CLp9IxAcY":"cover","oecdcCGKp":"category","L618rsERE":"readTime","EBhlwJhrZ":"title","VLtQjMgz0":"linkLabel"}' } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  tgklfzyJK_default as default
};
