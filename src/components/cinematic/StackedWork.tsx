import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";
import { EDITORIAL_EASE, TIGHT_SPRING } from "../../utils/motion";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { DrawRule, RevealWords, ScrollFillText } from "./Kinetic";

const CARD_SURFACES = [
  "bg-[#131311]",
  "bg-[#161613]",
  "bg-[#131311]",
  "bg-[#161613]",
  "bg-[#131311]",
  "bg-[#161613]",
];

export function StackedWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="work"
      aria-label="Selected projects"
      className="px-5 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-20 sm:pb-32 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 sm:pb-12">
          <div className="lg:col-span-7">
            <RevealWords
              text="Selected work"
              as="h2"
              className="font-display font-semibold tracking-[-0.035em] leading-[0.95] text-[clamp(2.5rem,6.5vw,5.5rem)] [font-stretch:90%]"
            />
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <ScrollFillText
              text="Six real products shipped from database rules to crisp interfaces."
              accents={["real", "database", "interfaces."]}
              as="p"
              className="text-base sm:text-lg leading-relaxed lg:ml-auto max-w-[38ch]"
              offset={["start 0.9", "end 0.65"]}
            />
          </div>
        </div>

        <DrawRule className="bg-line mb-10 sm:mb-14" />

        {/* Sticky stacking cards */}
        <div ref={containerRef} className="relative space-y-8 lg:space-y-12">
          {plainProjects.map((project, index) => {
            const total = plainProjects.length;
            const targetScale = 1 - (total - 1 - index) * 0.032;
            const rangeStart = index / total;
            return (
              <StickyProjectCard
                key={project.id}
                project={project}
                index={index}
                total={total}
                progress={scrollYProgress}
                range={[rangeStart, 1]}
                targetScale={targetScale}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface StickyProjectCardProps {
  project: PlainProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
  range: [number, number];
  targetScale: number;
}

function StickyProjectCard({
  project,
  index,
  total,
  progress,
  range,
  targetScale,
}: StickyProjectCardProps) {
  const [inspecting, setInspecting] = useState(false);
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const scale = useTransform(progress, range, [1, targetScale]);
  const scrimEnd = Math.min(1, range[0] + 1 / total);
  const scrimOpacity = useTransform(
    progress,
    [range[0], scrimEnd],
    index === total - 1 ? [0, 0] : [0, 0.42]
  );

  const { scrollYProgress: cardScroll } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const mediaY = useTransform(cardScroll, [0, 1], [18, -18]);

  const stickyTop = 76 + index * 18;
  const num = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  return (
    <div
      className="relative lg:sticky"
      style={{ top: `${stickyTop}px`, zIndex: index + 1 }}
    >
      <motion.article
        ref={cardRef}
        style={reduce ? undefined : { scale }}
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className={`relative isolate origin-top rounded-2xl border border-line/90 ${
          CARD_SURFACES[index % CARD_SURFACES.length]
        } shadow-[0_24px_70px_-28px_rgba(0,0,0,0.92)] overflow-hidden will-change-transform`}
      >
        {!reduce && index < total - 1 && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: scrimOpacity }}
            className="pointer-events-none absolute inset-0 z-20 bg-paper"
          />
        )}
        {/* Top bar inside card */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-line/80">
          <div className="flex items-center gap-3 font-mono text-xs text-ink-muted tnum">
            <span className="text-sun font-medium">
              {num} / {totalStr}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.dateLabel}</span>
          </div>

          <div className="flex items-center gap-2">
            <div
              role="tablist"
              aria-label={`${project.title} view`}
              className="inline-flex items-center p-0.5 rounded-full bg-paper border border-line"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!inspecting}
                onClick={() => setInspecting(false)}
                className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  !inspecting ? "text-sun-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {!inspecting && (
                  <motion.span
                    layoutId={`card-tab-${project.id}`}
                    transition={TIGHT_SPRING}
                    className="absolute inset-0 rounded-full bg-sun"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  Overview
                </span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inspecting}
                onClick={() => setInspecting(true)}
                className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  inspecting ? "text-sun-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {inspecting && (
                  <motion.span
                    layoutId={`card-tab-${project.id}`}
                    transition={TIGHT_SPRING}
                    className="absolute inset-0 rounded-full bg-sun"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  Under the hood
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Main card content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 p-5 sm:p-8 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display font-semibold tracking-[-0.03em] leading-[1.02] text-[clamp(2rem,3.6vw,3.1rem)] text-ink">
                  {project.title}
                </h3>
                <span className="font-mono text-[11px] text-ink-muted shrink-0">
                  {project.status}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {!inspecting ? (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="space-y-5"
                  >
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-3 py-1 rounded-full bg-paper border border-line text-xs text-ink-secondary"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-mono text-ink-muted pt-1">
                      {project.tools.join(" · ")}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="details"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="space-y-4"
                  >
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-sun">
                        The problem
                      </p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-sun">
                        How I built it
                      </p>
                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {project.whatIBuilt}
                      </p>
                    </div>
                    <div className="space-y-1 pt-2 border-t border-line/80">
                      <p className="font-mono text-[11px] text-ink-muted">Tradeoff</p>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {project.tradeoff}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-5 pt-2 border-t border-line/70">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-sun hover:text-ink transition-colors"
                >
                  <span className="clean-link">Live app</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                <span className="clean-link">Source code</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right visual / architecture column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              {!inspecting ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="group overflow-hidden rounded-xl"
                >
                  <motion.div
                    style={reduce ? undefined : { y: mediaY }}
                    className="will-change-transform"
                  >
                    <ProjectPreviewFrame
                      project={project}
                      className="aspect-[16/10] w-full [&_img]:transition-transform [&_img]:duration-700 [&_img]:ease-[cubic-bezier(0.16,1,0.3,1)] [&_img]:group-hover:scale-[1.035]"
                    />
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="rounded-xl border border-line bg-paper p-5 sm:p-6 space-y-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-base font-medium text-ink">
                      How it runs in 3 steps
                    </span>
                    <span className="font-mono text-[11px] text-sun">
                      {project.releaseTag}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.nodes.slice(0, 3).map((node, i) => (
                      <motion.div
                        key={node.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: i * 0.06,
                          ease: EDITORIAL_EASE,
                        }}
                        className="rounded-xl bg-surface border border-line/80 p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-sun">
                            0{i + 1}
                          </span>
                          <span className="font-mono text-[10px] text-ink-muted">
                            {node.detailTag}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-ink">
                          {node.title}
                        </p>
                        <p className="text-xs text-ink-secondary leading-relaxed">
                          {node.shortNote}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-ink-muted">Result</span>
                    <span className="text-ink font-medium">{project.speedNote}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
