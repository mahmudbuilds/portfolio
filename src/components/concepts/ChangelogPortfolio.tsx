import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import { plainBio, plainProjects, plainTimeline } from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { ProjectMiniDemo } from "../shared/InteractiveDemos";
import { SimpleFooter } from "../shared/SimpleFooter";
import { SNAPPY_SPRING, SMOOTH_EASE } from "../../utils/motion";

interface ChangelogPortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function ChangelogPortfolio({ onOpenResume }: ChangelogPortfolioProps) {
  const [openId, setOpenId] = useState<string | null>(plainProjects[0].id);
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 0.75", "end 0.85"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="text-sm font-medium tracking-[-0.01em] text-ink">
            {plainBio.name}
          </a>
          <div className="flex items-center gap-5 text-xs font-medium text-ink-muted">
            <span className="font-mono hidden sm:inline">Ship Log</span>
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

      <main id="top" className="max-w-4xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-16 sm:space-y-20">
        {/* Swiss-inspired quiet header */}
        <section className="space-y-4 max-w-2xl">
          <MaskedHeading
            as="h1"
            className="text-[clamp(2.35rem,5.5vw,3.9rem)] leading-[1.04] tracking-[-0.035em] font-medium text-ink"
          >
            Everything I’ve shipped, with demos you can try.
          </MaskedHeading>
          <p className="text-base text-ink-secondary leading-relaxed">
            A running log of apps, tools, and lessons learned — written in plain
            English. Click any entry to open a working mini-demo right inside
            the feed.
          </p>
        </section>

        {/* Timeline Rail Feed */}
        <section ref={railRef} className="relative pl-7 sm:pl-10" aria-label="Release timeline">
          {/* Static background hairline rail */}
          <div
            className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-line"
            aria-hidden="true"
          />
          {/* Scroll-scrubbed progress indicator */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-ink origin-top"
            aria-hidden="true"
          />

          <div className="space-y-6">
            {plainProjects.map((project, idx) => {
              const isOpen = openId === project.id;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0.25, filter: "blur(4px)", y: 12 }}
                  whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.38, delay: idx * 0.04, ease: SMOOTH_EASE }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] sm:-left-[34px] top-6 w-2.5 h-2.5 rounded-full border-2 border-paper transition-colors ${
                      isOpen ? "bg-ink scale-110" : "bg-line-strong"
                    }`}
                  />

                  <div
                    className={`rounded-2xl border transition-colors overflow-hidden ${
                      isOpen
                        ? "border-line-strong bg-surface-elevated shadow-xs"
                        : "border-line bg-surface-elevated/60 hover:border-line-strong"
                    }`}
                  >
                    {/* Clickable Row Header */}
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : project.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start cursor-pointer"
                    >
                      <div className="md:col-span-3 flex md:flex-col gap-2 md:gap-1 items-center md:items-start">
                        <span className="font-mono text-xs text-ink font-medium tabular-nums">
                          {project.dateLabel} · {project.releaseTag}
                        </span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {project.category}
                        </span>
                      </div>

                      <div className="md:col-span-8 space-y-1.5">
                        <h2 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-ink">
                          {project.title}
                        </h2>
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="md:col-span-1 flex md:justify-end">
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={SNAPPY_SPRING}
                          className="w-7 h-7 rounded-full border border-line flex items-center justify-center text-ink-muted"
                        >
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </motion.span>
                      </div>
                    </button>

                    {/* Expandable Inline Drawer with Interactive Mini-Demo */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="drawer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-line space-y-5">
                            {/* Live interactive mini-demo */}
                            <ProjectMiniDemo projectId={project.id} />

                            {/* Plain-language summary note */}
                            <div className="rounded-xl bg-surface/60 border border-line p-4 space-y-2">
                              <p className="text-xs font-medium text-ink">
                                {project.ruleSnippet.label}
                              </p>
                              <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                                {project.ruleSnippet.lines.map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                              <div className="flex flex-wrap gap-1.5">
                                {project.tools.map((tool) => (
                                  <span
                                    key={tool}
                                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface border border-line text-ink-muted"
                                  >
                                    {tool}
                                  </span>
                                ))}
                              </div>

                              <div className="flex items-center gap-5 text-xs sm:text-sm font-medium">
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="clean-link gap-1 text-ink"
                                  >
                                    <span>Open live app</span>
                                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                  </a>
                                )}
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="clean-link gap-1 text-ink-muted hover:text-ink transition-colors"
                                >
                                  <span>See code</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}

            {/* Career milestone entry */}
            {plainTimeline.map((entry) => (
              <motion.article
                key={entry.date}
                initial={{ opacity: 0.25, filter: "blur(4px)", y: 12 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.38, ease: SMOOTH_EASE }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[34px] top-6 w-2.5 h-2.5 rounded-full border-2 border-paper bg-line-strong"
                />
                <div className="rounded-2xl border border-line bg-surface/50 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6">
                  <div className="md:col-span-3 font-mono text-xs text-ink-muted tabular-nums">
                    {entry.date}
                  </div>
                  <div className="md:col-span-9 space-y-2.5">
                    <h2 className="text-lg font-medium text-ink">{entry.title}</h2>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {entry.summary}
                    </p>
                    <ul className="space-y-1.5 text-sm text-ink-secondary">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span className="text-ink-muted">—</span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <SimpleFooter onOpenResume={onOpenResume} />
      </main>
    </div>
  );
}
