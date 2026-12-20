import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight, FileText } from "lucide-react";
import {
  plainBio,
  plainProjects,
  plainSkills,
  plainTimeline,
  type PlainProject,
} from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { SimpleFooter } from "../shared/SimpleFooter";
import { SNAPPY_SPRING, TIGHT_SPRING, SMOOTH_EASE } from "../../utils/motion";

type ViewMode = "product" | "systems";

interface DualModePortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function DualModePortfolio({ onOpenResume }: DualModePortfolioProps) {
  const [mode, setMode] = useState<ViewMode>("product");

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Clean top bar with the signature segmented toggle */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <a
            href="#top"
            className="text-sm font-medium tracking-[-0.01em] text-ink whitespace-nowrap"
          >
            {plainBio.name}
          </a>

          <div
            role="tablist"
            aria-label="Choose portfolio view"
            className="inline-flex items-center p-1 rounded-full border border-line bg-surface"
          >
            {(
              [
                { id: "product", label: "Product" },
                { id: "systems", label: "Behind the scenes" },
              ] as const
            ).map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`relative px-3 sm:px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active ? "text-accent-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dual-mode-pill"
                      transition={TIGHT_SPRING}
                      className="absolute inset-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={(e) => onOpenResume(e.currentTarget)}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      </header>

      <main id="top" className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-24 sm:space-y-28">
        {/* Hero */}
        <section className="max-w-3xl space-y-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4, y: 10 }}
              animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
              exit={{ clipPath: "inset(100% 0 0 0)", opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: SMOOTH_EASE }}
              className="space-y-5"
            >
              <MaskedHeading
                as="h1"
                className="text-[clamp(2.4rem,5.8vw,4.25rem)] leading-[1.03] tracking-[-0.035em] font-medium text-ink"
              >
                {mode === "product"
                  ? "Apps that feel calm, quick, and clear."
                  : "Quiet rules that keep data honest."}
              </MaskedHeading>
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
                {mode === "product"
                  ? "I’m Mahmud Tella. I build web products people enjoy using — clear screens, smooth motion, and zero unnecessary clutter."
                  : "Flip back to Product anytime. Here’s the plain-English look at how each app saves data, handles traffic spikes, and stops costly mistakes."}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm text-ink-muted">
            <span>{plainBio.availability}</span>
            <span>{plainBio.location}</span>
            <button
              type="button"
              onClick={() => setMode(mode === "product" ? "systems" : "product")}
              className="inline-flex items-center gap-1 text-ink font-medium clean-link cursor-pointer"
            >
              <span>
                {mode === "product" ? "Peek behind the scenes" : "Back to finished apps"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Project Showcase — morphs cleanly in place */}
        <section className="space-y-16 sm:space-y-20" aria-label="Selected work">
          {plainProjects.map((project, index) => (
            <ProjectMorphRow
              key={project.id}
              project={project}
              mode={mode}
              reversed={index % 2 === 1}
            />
          ))}
        </section>

        {/* Skills + Experience */}
        <section className="border-t border-line pt-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-xl font-medium tracking-[-0.02em] text-ink">
              Experience
            </h2>
            {plainTimeline.map((item) => (
              <div key={item.date} className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                    {item.date}
                  </span>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {plainSkills.map((group) => (
              <div key={group.group} className="space-y-2.5">
                <h3 className="text-sm font-medium text-ink">{group.group}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">
                  {group.summary}
                </p>
                <ul className="space-y-1 pt-1">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-xs font-mono text-ink-secondary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <SimpleFooter onOpenResume={onOpenResume} />
      </main>
    </div>
  );
}

function ProjectMorphRow({
  project,
  mode,
  reversed,
}: {
  project: PlainProject;
  mode: ViewMode;
  reversed: boolean;
}) {
  return (
    <motion.article
      layout
      transition={SNAPPY_SPRING}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-line pt-12 first:border-t-0 first:pt-0"
    >
      {/* Text Column */}
      <div
        className={`lg:col-span-5 space-y-5 ${reversed ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs font-mono text-ink-muted">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.dateLabel}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            {project.title}
          </h2>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {mode === "product" ? (
            <motion.div
              key="prod-text"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-2.5 py-1 rounded-full border border-line bg-surface text-xs text-ink-secondary"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="sys-text"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="space-y-3.5"
            >
              <div className="space-y-1">
                <p className="text-xs font-medium text-ink">The problem</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-ink">Trade-off I chose</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.tradeoff}
                </p>
              </div>
              <p className="text-xs font-mono text-ink-muted pt-1">
                {project.speedNote}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium">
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

      {/* Visual Column — smoothly wipes between finished app and behind-the-scenes blueprint */}
      <div
        className={`lg:col-span-7 ${reversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <motion.div layout transition={SNAPPY_SPRING} className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {mode === "product" ? (
              <motion.div
                key="prod-visual"
                initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0.2, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.34, ease: SMOOTH_EASE }}
              >
                <ProjectPreviewFrame
                  project={project}
                  className="aspect-[16/10] w-full shadow-xs"
                />
              </motion.div>
            ) : (
              <motion.div
                key="sys-visual"
                initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0.2, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.34, ease: SMOOTH_EASE }}
                className="rounded-xl border border-line bg-surface-elevated p-5 sm:p-6 space-y-5 min-h-[280px] flex flex-col justify-between"
              >
                {/* Simple flow strip */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink">How it flows</span>
                    <span className="font-mono text-ink-muted">
                      {project.tools.slice(0, 3).join(" · ")}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {project.nodes.map((node, i) => (
                      <div
                        key={node.id}
                        className="rounded-lg bg-surface border border-line p-2.5 space-y-1 relative"
                      >
                        <span className="font-mono text-[10px] text-ink-muted block">
                          {i + 1}. {node.detailTag}
                        </span>
                        <p className="text-xs font-medium text-ink leading-snug">
                          {node.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simple saved-data map */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-line">
                  {project.dataMap.map((group) => (
                    <div key={group.group} className="space-y-1.5">
                      <p className="text-xs font-medium text-ink">
                        {group.group}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.fields.map((field) => (
                          <span
                            key={field}
                            className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface border border-line text-ink-secondary"
                          >
                            {field}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-ink-muted leading-snug">
                        {group.note}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.article>
  );
}
