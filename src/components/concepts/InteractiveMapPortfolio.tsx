import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowUpRight, FileText, ChevronRight } from "lucide-react";
import { plainBio, plainProjects, type PlainProject } from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { SimpleFooter } from "../shared/SimpleFooter";
import { SNAPPY_SPRING, SMOOTH_EASE } from "../../utils/motion";

interface InteractiveMapPortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function InteractiveMapPortfolio({ onOpenResume }: InteractiveMapPortfolioProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="text-sm font-medium tracking-[-0.01em] text-ink">
            {plainBio.name}
          </a>
          <div className="flex items-center gap-5 text-xs font-medium text-ink-muted">
            <a href="#maps" className="hover:text-ink transition-colors hidden sm:inline">
              Project maps
            </a>
            <button
              type="button"
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-20 sm:space-y-24">
        <section className="max-w-3xl space-y-5">
          <MaskedHeading
            as="h1"
            className="text-[clamp(2.35rem,5.6vw,4.15rem)] leading-[1.04] tracking-[-0.035em] font-medium text-ink"
          >
            Click any step to see how each app actually works.
          </MaskedHeading>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
            I’m Mahmud Tella. Instead of long paragraphs, every project below is
            drawn as a simple path from start to finish. Hover or tap a step to
            read why I built it that way.
          </p>
        </section>

        <section id="maps" className="space-y-16 sm:space-y-20" aria-label="Interactive project maps">
          {plainProjects.map((project, index) => (
            <InteractiveProjectMapCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </section>

        <SimpleFooter onOpenResume={onOpenResume} />
      </main>
    </div>
  );
}

function InteractiveProjectMapCard({
  project,
  index,
}: {
  project: PlainProject;
  index: number;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState<string>(project.nodes[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;
  const activeNode =
    project.nodes.find((n) => n.id === activeId) ?? project.nodes[0];

  // Scroll-linked SVG connector drawing
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "center 0.55"],
  });
  const rawProgress = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const pathLength = useSpring(rawProgress, { stiffness: 180, damping: 28 });

  return (
    <article
      ref={sectionRef}
      className="border-t border-line pt-12 first:border-t-0 first:pt-0 space-y-8"
    >
      {/* Project Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-3 text-xs font-mono text-ink-muted">
            <span>0{index + 1}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.dateLabel}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="flex items-center gap-5 text-sm font-medium shrink-0">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="clean-link gap-1 text-ink"
            >
              <span>Live app</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clean-link gap-1 text-ink-muted hover:text-ink transition-colors"
          >
            <span>Code</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Sharp Monochrome Node Diagram */}
      <div className="relative rounded-2xl border border-line bg-surface-elevated p-5 sm:p-8 space-y-6">
        <div className="relative">
          {/* Desktop scroll-linked horizontal SVG connector line */}
          <svg
            viewBox="0 0 800 12"
            preserveAspectRatio="none"
            className="hidden md:block absolute top-1/2 -translate-y-1/2 left-8 right-8 w-[calc(100%-4rem)] h-3 pointer-events-none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="6"
              x2="800"
              y2="6"
              stroke="var(--border-line)"
              strokeWidth="1.5"
              strokeDasharray="4 5"
            />
            <motion.line
              x1="0"
              y1="6"
              x2="800"
              y2="6"
              stroke="var(--text-ink)"
              strokeWidth="1.5"
              style={{ pathLength }}
            />
          </svg>

          <div
            className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
            onMouseLeave={() => setHoveredId(null)}
          >
            {project.nodes.map((node, i) => {
              const isActive = node.id === activeId;
              const isDimmed = hoveredId !== null && hoveredId !== node.id;

              return (
                <motion.button
                  key={node.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(node.id)}
                  onFocus={() => setSelectedId(node.id)}
                  onClick={() => setSelectedId(node.id)}
                  animate={{
                    y: isActive ? -2 : 0,
                  }}
                  transition={SNAPPY_SPRING}
                  aria-pressed={selectedId === node.id}
                  className={`text-left rounded-xl p-4 border transition-colors cursor-pointer relative z-10 bg-surface-elevated ${
                    isActive
                      ? "border-ink shadow-xs"
                      : "border-line hover:border-line-strong"
                  }`}
                >
                  <motion.div
                    animate={{
                      opacity: isDimmed ? 0.45 : isActive ? 1 : 0.88,
                    }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[10px] text-ink-muted">
                        {node.step}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full transition-colors ${
                          isActive ? "bg-ink" : "bg-line-strong"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm font-medium text-ink leading-snug">
                      {node.title}
                    </p>
                    <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                      {node.shortNote}
                    </p>
                    {i < project.nodes.length - 1 && (
                      <ChevronRight
                        className="md:hidden w-3.5 h-3.5 text-ink-muted absolute right-3 top-4 opacity-50"
                        aria-hidden="true"
                      />
                    )}
                  </motion.div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Spring-damped detail drawer for the active node */}
        <motion.div
          layout
          transition={SNAPPY_SPRING}
          className="rounded-xl bg-surface border border-line p-5 overflow-hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: SMOOTH_EASE }}
              className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
            >
              <div className="md:col-span-4 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
                  <span>{activeNode.step}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-ink">{activeNode.detailTag}</span>
                </div>
                <h3 className="text-base font-medium text-ink">
                  {activeNode.title}
                </h3>
              </div>

              <div className="md:col-span-4 space-y-1">
                <p className="text-xs font-medium text-ink">Why it’s here</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {activeNode.why}
                </p>
              </div>

              <div className="md:col-span-4 space-y-1">
                <p className="text-xs font-medium text-ink">Tricky detail handled</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {activeNode.edgeCase}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </article>
  );
}
