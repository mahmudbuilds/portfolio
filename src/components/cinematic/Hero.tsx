import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, Check, Copy } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { copyToClipboard } from "../../utils/clipboard";
import { useLagosTime } from "../../hooks/useLagosTime";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProfileAvatar } from "../shared/ProfileAvatar";
import { Magnetic } from "./Kinetic";

// Each word maps to a real project trait: Vesper (fast), Resonance (reliable),
// ResuMind (private), Rumi (calm bill-splitting).
const FEELS = ["fast.", "reliable.", "private.", "calm."];

const delay = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;

function CyclingWord() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      setIndex((i) => (i + 1) % FEELS.length);
      interval = window.setInterval(() => setIndex((i) => (i + 1) % FEELS.length), 2600);
    }, 3200);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
  }, [reduce]);

  return (
    <span className="relative inline-flex overflow-hidden align-bottom text-sun pb-[0.1em] -mb-[0.1em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={FEELS[index]}
          initial={{ y: "105%", rotate: 6 }}
          animate={{ y: "0%", rotate: 0 }}
          exit={{ y: "-105%", rotate: -4 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="inline-block origin-bottom-left"
        >
          {FEELS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const time = useLagosTime();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });
  const y = useTransform(smooth, [0, 1], ["0%", "-18%"]);
  const scale = useTransform(smooth, [0, 1], [1, 0.92]);
  const opacity = useTransform(smooth, [0, 0.75], [1, 0]);
  const footerOpacity = useTransform(smooth, [0, 0.3], [1, 0]);

  const handleCopy = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-end px-5 sm:px-8 lg:px-12 pt-28 pb-6 overflow-hidden"
    >
      <motion.div style={{ y, scale, opacity }} className="origin-[0%_100%] will-change-transform">
        <div className="fade-up flex items-center gap-3.5 mb-8 sm:mb-12" style={delay(900)}>
          <ProfileAvatar size="md" />
          <div className="leading-tight">
            <p className="text-base font-medium">{plainBio.name}</p>
            <p className="text-sm text-ink-muted">
              {plainBio.role} · {plainBio.location}
            </p>
          </div>
        </div>

        <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.9] text-[clamp(3rem,10.2vw,10.5rem)] [font-stretch:88%]">
          <span className="line-mask">
            <span className="rise-in" style={delay(950)}>
              I build apps
            </span>
          </span>
          <span className="line-mask">
            <span className="rise-in" style={delay(1060)}>
              that feel <CyclingWord />
            </span>
          </span>
        </h1>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <p
            className="fade-up lg:col-span-5 text-lg sm:text-xl leading-relaxed text-ink-secondary max-w-[42ch]"
            style={delay(1250)}
          >
            {plainBio.intro}
          </p>
          <div
            className="fade-up lg:col-span-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:justify-end"
            style={delay(1350)}
          >
            <Magnetic>
              <button
                type="button"
                onClick={handleCopy}
                className="group relative inline-flex items-center gap-2.5 h-14 pl-6 pr-7 rounded-full bg-sun text-sun-ink text-base font-medium overflow-hidden cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <span className="relative inline-flex items-center gap-2.5 transition-colors duration-300 group-hover:text-paper">
                  {copied ? (
                    <Check className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span aria-live="polite">{copied ? "Email copied" : "Copy my email"}</span>
                </span>
              </button>
            </Magnetic>
            <a href="#work" className="group inline-flex items-center gap-2 text-base font-medium">
              <span className="clean-link">See the work</span>
              <ArrowDown
                className="w-4 h-4 transition-transform duration-500 group-hover:translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: footerOpacity }}
        className="mt-12 sm:mt-16"
      >
        <div
          className="fade-up pt-5 border-t border-line grid grid-cols-2 sm:grid-cols-3 items-center gap-4 text-xs sm:text-sm text-ink-muted"
          style={delay(1500)}
        >
          <span className="inline-flex items-center gap-2">
            <span className="status-dot w-2 h-2 rounded-full bg-[#4ade80]" aria-hidden="true" />
            {plainBio.availability}
          </span>
          <span className="hidden sm:block text-center font-mono tnum">
            Lagos, WAT · {time ?? "--:--"}
          </span>
          <span className="flex items-center justify-end gap-3">
            Scroll
            <span className="scroll-cue relative block w-px h-8 bg-line overflow-hidden" aria-hidden="true" />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
