import { useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { EDITORIAL_EASE, SMOOTH_EASE } from "../utils/motion";

interface EditorialRuleProps {
  className?: string;
  delay?: number;
}

/**
 * Architectural 1px rule that draws from left to right on scroll entry.
 * Decorative-only so content remains completely legible without JS.
 */
export function EditorialRule({ className = "bg-line", delay = 0 }: EditorialRuleProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
    />
  );
}

/**
 * Razor-thin scroll progress indicator pinned to the top edge of the viewport.
 */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={`h-[2px] w-full origin-left bg-ink/80 pointer-events-none ${className}`}
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

/**
 * Smooth GPU-composited scroll-triggered reveal for editorial blocks and cards.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  duration = 0.65,
}: ScrollRevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Scroll-driven parallax wrapper that gently shifts and scales its child
 * as it travels through the viewport.
 */
export function ParallaxFrame({
  children,
  className = "",
  offset = 28,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 0.5, 1], [offset, 0, -offset * 0.65]);
  const scale = useTransform(smoothProgress, [0, 0.38, 0.85, 1], [0.96, 1, 1, 0.98]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollTimelineLineProps {
  children: ReactNode;
  className?: string;
}

/**
 * Vertical timeline container whose hairline border draws downward in sync with scroll.
 */
export function ScrollTimelineLine({ children, className = "" }: ScrollTimelineLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 82%", "end 55%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className={`relative pl-5 ${className}`}>
      <div
        aria-hidden="true"
        className="absolute left-0 top-1 bottom-1 w-px bg-line/60"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute left-0 top-1 bottom-1 w-px origin-top bg-ink/70"
      />
      {children}
    </div>
  );
}

interface MaskRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Editorial masked-line entrance for hero display typography.
 * When `immediate` is true, renders visibly on initial SSR paint for optimal LCP.
 */
export function MaskReveal({
  children,
  delay = 0,
  duration = 0.68,
  className = "",
  immediate = false,
}: MaskRevealProps) {
  if (immediate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)", y: 20 }}
      animate={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
      transition={{ duration, delay, ease: SMOOTH_EASE }}
    >
      {children}
    </motion.div>
  );
}
