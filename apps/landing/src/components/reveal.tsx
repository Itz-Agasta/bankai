import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Planhat's one easing, used for every entrance on the page.
const ease = [0.44, 0, 0.56, 1] as const;

export function Rise({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

// words go from grey to ink, one after another, as the paragraph comes into view
export function Words({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <motion.p
      className={className}
      initial={reduced ? false : "dim"}
      whileInView="lit"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ staggerChildren: 0.035 }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          variants={{ dim: { opacity: 0.18 }, lit: { opacity: 1 } }}
          transition={{ duration: 0.35, ease }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.p>
  );
}

// grows from inset to full width while it scrolls into place
export function ScaleIn({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  return (
    <motion.div ref={ref} className={className} style={reduced ? undefined : { scale }}>
      {children}
    </motion.div>
  );
}

// a line of a big heading slides up from behind its own baseline, like a title card
export function MaskLine({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    // the padding keeps descenders (j, g) out of the clip
    <span className={cn("-mb-[0.12em] block overflow-hidden pb-[0.12em]", className)}>
      <motion.span
        className="block"
        initial={reduced ? { opacity: 0 } : { y: "110%" }}
        whileInView={reduced ? { opacity: 1 } : { y: "0%" }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: reduced ? 0.3 : 0.9, ease: [0.23, 1, 0.32, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
