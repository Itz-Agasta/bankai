import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface GlassBadgeProps {
  text: string;
  emoji?: string;
  prefix?: string;
  leading?: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  tone?: "light" | "dark" | "success";
  compact?: boolean;
}

const glassTones = {
  light:
    "border-border bg-card/85 text-foreground [@media(prefers-reduced-transparency:reduce)]:bg-card",
  dark: "border-white/15 bg-white/5 text-white/90 [@media(prefers-reduced-transparency:reduce)]:bg-[#193b2a]",
  success:
    "border-success/20 bg-card/85 text-success [@media(prefers-reduced-transparency:reduce)]:bg-card",
};

const particles = [
  { left: "20%", top: "10%", duration: 2, delay: 0 },
  { left: "50%", top: "30%", duration: 2.5, delay: 0.3 },
  { left: "80%", top: "50%", duration: 3, delay: 0.6 },
];

export function GlassBadge({
  text,
  emoji,
  prefix,
  leading,
  className,
  href,
  onClick,
  tone = "light",
  compact = false,
}: GlassBadgeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const playEffects = inView && !reduceMotion;
  const Element = href ? "a" : onClick ? "button" : "span";

  return (
    <motion.span
      ref={ref}
      initial={false}
      whileInView={
        reduceMotion
          ? undefined
          : {
              opacity: [0.65, 1],
              y: [-20, 0],
              scale: [0.9, 1],
            }
      }
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      className={cn("inline-flex max-w-full min-w-0", className)}
    >
      <Badge
        asChild
        className={cn(
          "group relative isolate max-w-full min-w-0 shrink overflow-visible bg-transparent font-semibold whitespace-normal [a&]:hover:bg-transparent",
          compact
            ? "gap-2 px-3 py-1 text-xs"
            : "gap-1.5 px-3 py-2 text-xs sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm md:px-5",
          tone === "dark"
            ? "text-white/90 focus-visible:ring-white/60"
            : tone === "success"
              ? "text-success"
              : "text-foreground",
          (href || onClick) && "min-h-11 cursor-pointer",
        )}
      >
        <Element href={href} type={Element === "button" ? "button" : undefined} onClick={onClick}>
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full">
            <span
              className={cn(
                "absolute inset-0 rounded-full border backdrop-blur-xl [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
                glassTones[tone],
              )}
            />
            <span className="absolute inset-0 rounded-full bg-linear-to-br from-white/20 via-white/5 to-transparent opacity-60" />
            <span className="absolute inset-0 rounded-full bg-linear-to-tl from-blue-400/10 via-transparent to-white/10" />
            <span className="absolute inset-px rounded-full bg-linear-to-br from-white/10 to-transparent" />
            <span className="absolute inset-0 rounded-full bg-linear-to-r from-blue-400/5 via-white/5 to-blue-400/5 opacity-0 group-hover:opacity-100 motion-safe:transition-opacity motion-safe:duration-500" />
            <span className="absolute -inset-1 rounded-full bg-linear-to-r from-blue-400/20 via-white/10 to-blue-400/20 opacity-0 blur-sm group-hover:opacity-60 motion-safe:transition-opacity motion-safe:duration-500" />
            {playEffects && (
              <>
                <span className="absolute inset-0 overflow-hidden rounded-full">
                  <motion.span
                    className="absolute inset-0 -skew-x-12 bg-linear-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "200%" }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: 1 }}
                  />
                </span>
                <span className="absolute inset-0 hidden sm:block">
                  {particles.map(({ left, top, duration, delay }) => (
                    <motion.span
                      key={left}
                      className="absolute size-1 rounded-full bg-blue-400/40"
                      style={{ left, top }}
                      animate={{
                        y: [-10, -20, -10],
                        opacity: [0.4, 0.8, 0.4],
                        scale: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration,
                        delay,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </span>
              </>
            )}
          </span>
          {leading && <span className="relative inline-flex shrink-0">{leading}</span>}
          {emoji && (
            <motion.span
              aria-hidden="true"
              className="relative shrink-0 text-sm sm:text-base md:text-lg"
              animate={
                playEffects
                  ? { rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }
                  : { rotate: 0, scale: 1 }
              }
              transition={
                playEffects
                  ? { duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }
                  : { duration: 0 }
              }
            >
              {emoji}
            </motion.span>
          )}
          {prefix && (
            <span className="relative shrink-0 border-r border-current/20 pr-1.5 tabular-nums sm:pr-2">
              {prefix}
            </span>
          )}
          <span className="relative min-w-0 text-left tracking-wide">{text}</span>
        </Element>
      </Badge>
    </motion.span>
  );
}
