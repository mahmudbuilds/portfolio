import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { plainBio, plainProjects, type PlainProject } from "../../data/conceptsData";
import { copyToClipboard } from "../../utils/clipboard";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { Magnetic } from "./Kinetic";

const INITIAL_CYCLE_MS = 4800;
const CYCLE_MS = 3800;

interface HeroSlide {
  word: string;
  project: PlainProject;
  caption: string;
}

const SHOWCASE_CONFIG: { word: string; projectId: PlainProject["id"]; caption: string }[] = [
  { word: "fast.", projectId: "vesper", caption: "60 FPS keyboard-first workspace" },
  { word: "reliable.", projectId: "resonance", caption: "Auto-failover AI voice studio" },
  { word: "private.", projectId: "resumind", caption: "Zero-upload in-browser PDF parser" },
  { word: "calm.", projectId: "rumi", caption: "Auto-settling shared flat bills" },
];

const HERO_SHOWCASE: HeroSlide[] = SHOWCASE_CONFIG.map(({ word, projectId, caption }) => {
  const project = plainProjects.find((item) => item.id === projectId);
  if (!project) {
    throw new Error(`Hero showcase project "${projectId}" not found in plainProjects`);
  }
  return { word, project, caption };
});

const delay = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;

function CyclingWord({ word, reduce }: { word: string; reduce: boolean }) {
  if (reduce) {
    return <span className="inline-block text-sun">{word}</span>;
  }

  return (
    <span className="relative inline-flex overflow-hidden align-bottom text-sun pb-[0.1em] -mb-[0.1em]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "105%", rotate: 6 }}
          animate={{ y: "0%", rotate: 0 }}
          exit={{ y: "-105%", rotate: -4 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="inline-block origin-bottom-left"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [copied, setCopied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hasCycled, setHasCycled] = useState(false);
  const [cycleTick, setCycleTick] = useState(0);
  const reduce = Boolean(useReducedMotion());

  const activeDurationMs = hasCycled ? CYCLE_MS : INITIAL_CYCLE_MS;
  const active = HERO_SHOWCASE[activeIndex];
  const primaryHref = active.project.liveUrl ?? active.project.githubUrl;
  const primaryLabel = active.project.liveUrl ? "Live app" : "Source";

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setTimeout(() => {
      setHasCycled(true);
      setActiveIndex((i) => (i + 1) % HERO_SHOWCASE.length);
    }, activeDurationMs);
    return () => window.clearTimeout(id);
  }, [activeIndex, activeDurationMs, paused, reduce, cycleTick]);

  const selectSlide = (index: number) => {
    setHasCycled(true);
    setActiveIndex(index);
    setCycleTick((t) => t + 1);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % HERO_SHOWCASE.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + HERO_SHOWCASE.length) % HERO_SHOWCASE.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = HERO_SHOWCASE.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      selectSlide(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const handleShowcaseBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setPaused(false);
    }
  };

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
      className="relative min-h-[100svh] flex flex-col px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-6 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto w-full flex-1 flex flex-col justify-between">
        <motion.div
          style={reduce ? undefined : { y, scale, opacity }}
          className="my-auto py-6 lg:py-8 origin-center will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 xl:gap-12 items-center">
            {/* Left column: display headline, intro, and CTAs */}
            <div className="lg:col-span-7 min-w-0">
              <h1 className="font-display font-semibold tracking-[-0.04em] leading-[0.92] text-[clamp(2.5rem,10.2vw,4.5rem)] lg:text-[clamp(3.15rem,5.2vw,5.25rem)] [font-stretch:88%]">
                <span className="line-mask">
                  <span className="rise-in" style={delay(950)}>
                    I build apps
                  </span>
                </span>
                <span className="line-mask sm:whitespace-nowrap">
                  <span className="rise-in" style={delay(1060)}>
                    that feel <CyclingWord word={active.word} reduce={reduce} />
                  </span>
                </span>
              </h1>

              <p
                className="fade-up mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl leading-relaxed text-ink-secondary max-w-[42ch]"
                style={delay(1200)}
              >
                {plainBio.intro}
              </p>

              <div
                className="fade-up mt-8 sm:mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
                style={delay(1300)}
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

            {/* Right column: word-synced project preview card */}
            <div
              className="fade-up lg:col-span-5 min-w-0 rounded-2xl border border-line bg-surface overflow-hidden"
              style={delay(1150)}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={handleShowcaseBlur}
            >
              {/* Media stage */}
              <div
                id="hero-showcase-panel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${active.project.id}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated"
              >
                <a
                  href={`#project-${active.project.id}`}
                  aria-label={`Jump to ${active.project.title} in selected work`}
                  className="group block relative w-full h-full focus-visible:outline-offset-[-3px]"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={active.project.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
                      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
                      transition={
                        reduce
                          ? { duration: 0.15 }
                          : { duration: 0.55, ease: EDITORIAL_EASE }
                      }
                      className="absolute inset-0 w-full h-full"
                    >
                      <ProjectPreviewFrame
                        project={active.project}
                        frameless
                        eager
                        compact={active.project.id === "resumind"}
                        className="w-full h-full [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[&_img]:scale-[1.03]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </a>
              </div>

              {/* Caption bar */}
              <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-t border-line flex items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={active.project.id}
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={
                        reduce
                          ? { duration: 0.15 }
                          : { duration: 0.28, ease: EDITORIAL_EASE }
                      }
                      className="min-w-0"
                    >
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="font-display text-sm sm:text-base font-semibold tracking-[-0.02em] text-ink truncate">
                          {active.project.title}
                        </span>
                        <span className="font-mono text-[11px] text-sun shrink-0">
                          {active.project.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary truncate">
                        {active.caption}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group shrink-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-sun hover:text-ink transition-colors"
                >
                  <span className="clean-link">{primaryLabel}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Project switcher rail */}
              <div
                role="tablist"
                aria-label="Featured projects"
                className="grid grid-cols-4 divide-x divide-line border-t border-line bg-paper/50"
              >
                {HERO_SHOWCASE.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.project.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`hero-tab-${slide.project.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls="hero-showcase-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectSlide(index)}
                      onKeyDown={(e) => handleTabKeyDown(e, index)}
                      className={`relative px-2 py-2.5 sm:py-3 text-[11px] sm:text-xs tracking-[-0.01em] truncate transition-colors cursor-pointer focus-visible:outline-offset-[-2px] ${
                        isActive
                          ? "text-ink font-medium"
                          : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {isActive &&
                        (!reduce && !paused ? (
                          <motion.span
                            key={`${activeIndex}-${cycleTick}-${paused}`}
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: activeDurationMs / 1000,
                              ease: "linear",
                            }}
                            className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-sun"
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            className="absolute top-0 left-0 right-0 h-[2px] bg-sun"
                          />
                        ))}
                      <span className="truncate block">{slide.project.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          style={reduce ? undefined : { opacity: footerOpacity }}
          className="mt-8 sm:mt-12"
        >
          <div
            className="fade-up pt-5 border-t border-line grid grid-cols-2 sm:grid-cols-3 items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-ink-muted"
            style={delay(1500)}
          >
            <span className="inline-flex items-center gap-2">
              <span className="status-dot w-2 h-2 rounded-full bg-[#4ade80]" aria-hidden="true" />
              {plainBio.availability}
            </span>
            <span className="col-span-2 sm:col-span-1 order-3 sm:order-2 sm:text-center">
              {plainBio.role} · {plainBio.location}
            </span>
            <span className="order-2 sm:order-3 flex items-center justify-end gap-3">
              Scroll
              <span className="scroll-cue relative block w-px h-8 bg-line overflow-hidden" aria-hidden="true" />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
