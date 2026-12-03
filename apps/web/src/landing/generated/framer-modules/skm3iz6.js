// http-url:https://framerusercontent.com/modules/6btGSZilXlMnM7dQglNL/kZbvsFGkYMeWjuxCvCCP/ParallaxBackground.js
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "unframer";
import { useEffect, useRef, useState } from "react";
var SMOOTH_SCROLL_EVENT = "metrivo-smooth-scroll";
var DEFAULT_IMAGE = { src: "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg", alt: "" };
function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}
function ParallaxBackground(props) {
  const { image = DEFAULT_IMAGE, strength = 40, overlayTop = "rgba(8, 34, 26, 0.62)", overlayBottom = "rgba(8, 34, 26, 0.82)", style } = props;
  const isStatic = useIsStaticRenderer();
  const ref = useRef(null);
  const photoRef = useRef(null);
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(prefersReduced()), []);
  useEffect(() => {
    const el = ref.current;
    const photo = photoRef.current;
    if (!el || !photo) return;
    if (isStatic || reduced || typeof window === "undefined") {
      photo.style.transform = "";
      return;
    }
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      const offset = (progress - 0.5) * (strength / 100) * r.height;
      photo.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const onSmoothScroll = () => {
      if (!visible) return;
      if (frame) cancelAnimationFrame(frame);
      update();
    };
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    }) : null;
    if (observer) observer.observe(el);
    else visible = true;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener(SMOOTH_SCROLL_EVENT, onSmoothScroll);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener(SMOOTH_SCROLL_EVENT, onSmoothScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [isStatic, reduced, strength]);
  const slack = strength / 2 + 2;
  return /* @__PURE__ */ _jsxs("div", { ref, "aria-hidden": "true", style: { position: "relative", width: "100%", height: "100%", overflow: "hidden", ...style }, children: [image?.src && /* @__PURE__ */ _jsx("img", { ref: photoRef, src: image.src, srcSet: image.srcSet, sizes: "100vw", alt: "", loading: "lazy", decoding: "async", style: { position: "absolute", left: 0, top: `-${slack}%`, width: "100%", height: `${100 + slack * 2}%`, objectFit: "cover", willChange: "transform" } }), /* @__PURE__ */ _jsx("div", { style: { position: "absolute", inset: 0, background: `linear-gradient(180deg, ${overlayTop} 0%, ${overlayBottom} 100%)` } })] });
}
addPropertyControls(ParallaxBackground, { image: { type: ControlType.ResponsiveImage, title: "Photo" }, strength: { type: ControlType.Number, title: "Parallax", defaultValue: 40, min: 0, max: 80, step: 1, unit: "%" }, overlayTop: { type: ControlType.Color, title: "Overlay Top", defaultValue: "rgba(8, 34, 26, 0.62)" }, overlayBottom: { type: ControlType.Color, title: "Overlay Bottom", defaultValue: "rgba(8, 34, 26, 0.82)" } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "ParallaxBackground", "slots": [], "annotations": { "framerContractVersion": "1", "framerSupportedLayoutWidth": "fixed", "framerSupportedLayoutHeight": "fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  ParallaxBackground as default
};
