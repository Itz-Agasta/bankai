import { useEffect, useLayoutEffect, useState, type RefObject } from "react";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia(reducedMotionQuery).matches);

  useEffect(() => {
    const query = matchMedia(reducedMotionQuery);
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useInView(ref: RefObject<HTMLElement | null>, once = false, rootMargin = "0px") {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, once, rootMargin]);

  return inView || !("IntersectionObserver" in window);
}

export function useScrollReveals(ref: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const elements = ref.current?.querySelectorAll<HTMLElement>("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "true");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -32px" },
    );

    elements?.forEach((element) => {
      element.setAttribute("data-revealed", "false");
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements?.forEach((element) => element.removeAttribute("data-revealed"));
    };
  }, [ref]);
}
