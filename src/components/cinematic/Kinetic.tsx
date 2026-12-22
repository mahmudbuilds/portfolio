import { useRef, type ReactNode, type PointerEvent } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { EDITORIAL_EASE } from "../../utils/motion";

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>["offset"];

const normalize = (word: string) => word.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

/* -------------------------------------------------------------------------- */
/* ScrollFillText                                                             */
/* -------------------------------------------------------------------------- */

type FillTone = "night" | "sun";

const TONES: Record<FillTone, { dim: string; full: string; marker: string; markerInk: string }> = {
  night: {
    dim: "text-[rgba(242,240,234,0.17)]",
    full: "text-ink",
    marker: "bg-sun",
    markerInk: "text-sun-ink",
  },
  sun: {
    dim: "text-[rgba(20,17,10,0.2)]",
    full: "text-sun-ink",
    marker: "bg-sun-ink",
    markerInk: "text-sun",
  },
};

interface ScrollFillTextProps {
  text: string;
  /** Words that light up with signature color or a marker swipe as they activate. */
  accents?: string[];
  accentStyle?: "marker" | "color";
  as?: "p" | "h2" | "h3" | "blockquote";
  className?: string;
  tone?: FillTone;
  offset?: ScrollOffset;
}

/**
 * Scroll-driven type: every word starts as a faint ghost and fills with
 * colour as it travels up the viewport, a wave running left to right.
 * Accent words either turn signature danfo-yellow or get a marker swipe behind them.
 * Real text sits in the base layer, so screen readers and search read it once.
 */
export function ScrollFillText({
  text,
  accents = [],
  accentStyle = "color",
  as = "p",
  className = "",
  tone = "night",
  offset = ["start 0.85", "end 0.5"],
}: ScrollFillTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const words = text.split(/\s+/).filter(Boolean);
  const accentSet = new Set(accents.map(normalize));
  const Tag = as as "p";
  const span = Math.min(0.45, 3 / Math.max(words.length, 1));

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => {
        const start = (i / Math.max(words.length, 1)) * (1 - span);
        return (
          <FillWord
            key={`${word}-${i}`}
            word={word}
            progress={scrollYProgress}
            range={[start, start + span]}
            accent={accentSet.has(normalize(word))}
            accentStyle={accentStyle}
            tone={tone}
            reduce={reduce}
          />
        );
      })}
    </Tag>
  );
}

function FillWord({
  word,
  progress,
  range,
  accent,
  accentStyle,
  tone,
  reduce,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
  accentStyle: "marker" | "color";
  tone: FillTone;
  reduce: boolean;
}) {
  const t = TONES[tone];
  const opacity = useTransform(progress, range, [0, 1]);
  const markerVisible = useTransform(
    progress,
    [range[0], range[0] + (range[1] - range[0]) * 0.06],
    [0, 1]
  );
  const wipeClip = useTransform(
    progress,
    range,
    ["inset(0 100% 0 0 round 0.14em)", "inset(0 0% 0 0 round 0.14em)"]
  );

  const isMarker = accent && accentStyle === "marker";
  const activeColorClass =
    accent && accentStyle === "color"
      ? tone === "night"
        ? "text-sun"
        : "text-sun-ink underline decoration-2 underline-offset-4"
      : t.full;

  if (reduce) {
    return (
      <>
        <span
          className={
            isMarker
              ? `relative inline-block ${t.markerInk} px-[0.1em] -mx-[0.1em] rounded-[0.14em] ${t.marker}`
              : activeColorClass
          }
        >
          {word}
        </span>{" "}
      </>
    );
  }

  if (isMarker) {
    return (
      <>
        <span className="relative inline-block">
          <span className={`relative ${t.dim}`}>{word}</span>
          <motion.span
            aria-hidden="true"
            style={{ clipPath: wipeClip, opacity: markerVisible }}
            className={`absolute -inset-x-[0.08em] top-0 bottom-0 px-[0.08em] rounded-[0.14em] ${t.marker} ${t.markerInk}`}
          >
            {word}
          </motion.span>
        </span>{" "}
      </>
    );
  }

  return (
    <>
      <span className="relative inline-block">
        <span className={`relative ${t.dim}`}>{word}</span>
        <motion.span
          aria-hidden="true"
          style={{ opacity }}
          className={`absolute left-0 top-0 ${activeColorClass}`}
        >
          {word}
        </motion.span>
      </span>{" "}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* RevealWords: masked word-by-word rise when a heading enters the viewport   */
/* -------------------------------------------------------------------------- */

interface RevealWordsProps {
  text: string;
  as?: "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
}

export function RevealWords({
  text,
  as = "h2",
  className = "",
  delay = 0,
  stagger = 0.06,
}: RevealWordsProps) {
  const Tag = motion[as];
  const words = text.split(" ");

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-top pb-[0.1em] -mb-[0.1em] mr-[0.24em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              shown: {
                y: "0%",
                rotate: 0,
                transition: { duration: 1, ease: EDITORIAL_EASE, delay: delay + i * stagger },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* -------------------------------------------------------------------------- */
/* DrawRule: hairline that draws from the left on entry                       */
/* -------------------------------------------------------------------------- */

export function DrawRule({ className = "bg-line", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1.2, delay, ease: EDITORIAL_EASE }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* VelocityMarquee: drifts on its own, speeds up and flips with scroll        */
/* -------------------------------------------------------------------------- */

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

interface VelocityMarqueeProps {
  children: ReactNode;
  baseVelocity?: number;
  className?: string;
}

export function VelocityMarquee({ children, baseVelocity = 2, className = "" }: VelocityMarqueeProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += direction.current * moveBy * factor;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`flex overflow-hidden whitespace-nowrap ${className}`}>
      <motion.div className="flex flex-nowrap whitespace-nowrap will-change-transform" style={{ x }}>
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} aria-hidden={copy > 0 ? true : undefined} className="flex shrink-0 items-center">
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Magnetic: element leans toward the pointer, springs home on leave          */
/* -------------------------------------------------------------------------- */

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.3, className = "" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const spring = { stiffness: 200, damping: 16, mass: 0.6 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
