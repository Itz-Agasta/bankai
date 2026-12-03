// http-url:https://framerusercontent.com/modules/9Vzo1lrQRGr9oeXc48NP/0AQV69IfaCKWCguJ1JgU/SmoothScroll.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "unframer";
import { useEffect } from "react";
var SMOOTH_SCROLL_EVENT = "metrivo-smooth-scroll";
function SmoothScroll(props) {
  const { enabled = true, smoothness = 0.5, style } = props;
  const isStatic = useIsStaticRenderer();
  useEffect(() => {
    if (isStatic || !enabled || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(any-pointer: fine)").matches) return;
    const rate = 20 - Math.max(0, Math.min(1, smoothness)) * 14;
    let target = window.scrollY;
    let current = window.scrollY;
    let lastSet = window.scrollY;
    let frame = 0;
    let lastTime = 0;
    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;
    let lockedAt = -1;
    let locked = false;
    const scrollLocked = () => {
      const now = performance.now();
      if (now - lockedAt > 16) {
        const html = getComputedStyle(document.documentElement).overflowY;
        const body = getComputedStyle(document.body).overflowY;
        locked = html === "hidden" || body === "hidden";
        lockedAt = now;
      }
      return locked;
    };
    let overflows = /* @__PURE__ */ new WeakMap();
    let overflowsAt = performance.now();
    const overflowOf = (el) => {
      const now = performance.now();
      if (now - overflowsAt > 1e3) {
        overflows = /* @__PURE__ */ new WeakMap();
        overflowsAt = now;
      }
      let value = overflows.get(el);
      if (value === void 0) {
        value = getComputedStyle(el).overflowY;
        overflows.set(el, value);
      }
      return value;
    };
    const innerScroller = (start, dy) => {
      let el = start instanceof Element ? start : null;
      while (el && el !== document.body && el !== document.documentElement) {
        const overflow = overflowOf(el);
        if ((overflow === "auto" || overflow === "scroll") && el.scrollHeight > el.clientHeight + 1) {
          const canDown = el.scrollTop + el.clientHeight < el.scrollHeight - 1;
          const canUp = el.scrollTop > 0;
          if (dy > 0 && canDown || dy < 0 && canUp) return true;
        }
        el = el.parentElement;
      }
      return false;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const tick = (time) => {
      if (Math.abs(window.scrollY - lastSet) > 1) {
        target = current = lastSet = window.scrollY;
        stop();
        return;
      }
      const dt = lastTime ? Math.min(0.05, (time - lastTime) / 1e3) : 1 / 60;
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-rate * dt));
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: "instant" });
      lastSet = current;
      window.dispatchEvent(new Event(SMOOTH_SCROLL_EVENT));
      if (current === target) {
        stop();
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    let nativeUntil = 0;
    const isTrackpad = (event) => {
      const legacy = event.wheelDeltaY;
      if (typeof legacy === "number" && legacy !== 0) return legacy === -3 * event.deltaY;
      return event.deltaMode === 0 && Math.abs(event.deltaY) < 50 && !Number.isInteger(event.deltaY / 4);
    };
    const onWheel = (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.shiftKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const now = performance.now();
      if (now < nativeUntil || !frame && isTrackpad(event)) {
        nativeUntil = now + 220;
        return;
      }
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const dy = event.deltaY * unit;
      if (dy === 0 || scrollLocked() || innerScroller(event.target, dy)) return;
      event.preventDefault();
      if (!frame) {
        target = current = lastSet = window.scrollY;
        lastTime = 0;
      }
      target = Math.max(0, Math.min(maxScroll(), target + dy));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      stop();
    };
  }, [isStatic, enabled, smoothness]);
  return /* @__PURE__ */ _jsx("div", { "aria-hidden": true, style: { ...style, position: "relative", width: 1, height: 1, pointerEvents: "none" } });
}
SmoothScroll.displayName = "Smooth Scroll";
addPropertyControls(SmoothScroll, { enabled: { type: ControlType.Boolean, title: "Enabled", defaultValue: true }, smoothness: { type: ControlType.Number, title: "Smoothness", defaultValue: 0.5, min: 0, max: 1, step: 0.05, hidden: (props) => !props.enabled } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "SmoothScroll", "slots": [], "annotations": { "framerIntrinsicHeight": "1", "framerContractVersion": "1", "framerIntrinsicWidth": "1", "framerSupportedLayoutHeight": "fixed", "framerSupportedLayoutWidth": "fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  SmoothScroll as default
};
