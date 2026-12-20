import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { plainBio, plainProjects, type PlainProject } from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { SimpleFooter } from "../shared/SimpleFooter";
import { STACK_SPRING, SNAPPY_SPRING } from "../../utils/motion";

interface ArtifactStackPortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function ArtifactStackPortfolio({ onOpenResume }: ArtifactStackPortfolioProps) {
  const [selectedProject, setSelectedProject] = useState<PlainProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="text-sm font-medium tracking-[-0.01em] text-ink">
            {plainBio.name}
          </a>
          <button
            type="button"
            onClick={(e) => onOpenResume(e.currentTarget)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        </div>
      </header>

      <main
        id="top"
        className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-20"
      >
        <section className="max-w-2xl space-y-4">
          <MaskedHeading
            as="h1"
            className="text-[clamp(2.4rem,5.8vw,4.15rem)] leading-[1.03] tracking-[-0.035em] font-medium text-ink"
          >
            Simple work, carefully stacked.
          </MaskedHeading>
          <p className="text-base text-ink-secondary leading-relaxed">
            I’m Mahmud Tella. Hover any card to fan out a quick peek behind the
            project, or click to bring the full story front and center.
          </p>
        </section>

        {/* Artifact Stack Grid — recedes gently while a focused case study is open */}
        <motion.section
          animate={{
            scale: selectedProject ? 0.975 : 1,
            opacity: selectedProject ? 0.32 : 1,
            filter: selectedProject ? "blur(3px)" : "blur(0px)",
          }}
          transition={STACK_SPRING}
          aria-label="Project stacks"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 sm:gap-y-16"
        >
          {plainProjects.map((project, idx) => (
            <ArtifactCard
              key={project.id}
              project={project}
              featuredWide={idx === 0}
              onOpen={() => setSelectedProject(project)}
            />
          ))}
        </motion.section>

        <SimpleFooter onOpenResume={onOpenResume} />
      </main>

      {/* Focused Center-Stage Case Study (shared-element expansion) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="artifact-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/45 backdrop-blur-xs overflow-y-auto"
          >
            <motion.article
              layoutId={`artifact-card-${selectedProject.id}`}
              transition={SNAPPY_SPRING}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="artifact-dialog-title"
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl elevated-surface-lg bg-surface-elevated p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.dateLabel}</span>
                  </div>
                  <h2
                    id="artifact-dialog-title"
                    className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink"
                  >
                    {selectedProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  className="w-9 h-9 rounded-full border border-line hover:border-ink flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <ProjectPreviewFrame
                project={selectedProject}
                className="aspect-[16/10] w-full"
              />

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-surface border border-line p-4 space-y-1">
                  <p className="text-xs font-medium text-ink">What it fixed</p>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="rounded-xl bg-surface border border-line p-4 space-y-1">
                  <p className="text-xs font-medium text-ink">Key trade-off</p>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {selectedProject.tradeoff}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-ink">Highlights</p>
                <ul className="space-y-1.5 text-sm text-ink-secondary">
                  {selectedProject.outcomes.map((line) => (
                    <li key={line} className="flex items-start gap-2">
                      <span className="text-ink-muted">—</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface border border-line text-ink-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-accent-ink text-xs font-medium hover:bg-accent-hover transition-colors"
                    >
                      <span>Open live app</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-line-strong text-ink text-xs font-medium hover:bg-surface transition-colors"
                  >
                    <span>See code</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ArtifactCard({
  project,
  featuredWide,
  onOpen,
}: {
  project: PlainProject;
  featuredWide?: boolean;
  onOpen: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative group ${featuredWide ? "md:col-span-2 lg:col-span-2" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Back Artifact 1: Mobile Quick-View Card (fans left/up on hover) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: hovered ? -18 : -4,
          y: hovered ? -18 : 2,
          rotate: hovered ? -6 : -1.5,
          opacity: hovered ? 1 : 0.72,
        }}
        transition={STACK_SPRING}
        className="hidden sm:flex flex-col justify-between pointer-events-none absolute -top-2 left-3 w-44 rounded-xl border border-line bg-surface-elevated p-3 shadow-sm z-0"
      >
        <p className="font-mono text-[10px] text-ink-muted mb-2">
          {project.mobilePreview.title}
        </p>
        <div className="space-y-1.5">
          {project.mobilePreview.items.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-2 text-[10px]"
            >
              <span className="text-ink truncate">{item.name}</span>
              <span className="font-mono text-ink-muted shrink-0">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Back Artifact 2: Outcome / Speed Summary Card (fans right/up on hover) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: hovered ? 18 : 4,
          y: hovered ? -14 : 4,
          rotate: hovered ? 5 : 1.5,
          opacity: hovered ? 1 : 0.68,
        }}
        transition={STACK_SPRING}
        className="hidden sm:flex flex-col justify-between pointer-events-none absolute -top-2 right-3 w-52 rounded-xl border border-line bg-surface p-3 shadow-sm z-0"
      >
        <p className="font-mono text-[10px] text-ink-muted mb-2">
          {project.artifactCard.title}
        </p>
        <div className="space-y-1">
          {project.artifactCard.lines.slice(0, 2).map((line) => (
            <div key={line.label} className="text-[10px] flex justify-between gap-2">
              <span className="text-ink-muted truncate">{line.label}</span>
              <span className="text-ink font-medium shrink-0">{line.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Front Main Interactive Card */}
      <motion.button
        type="button"
        layoutId={`artifact-card-${project.id}`}
        whileTap={{ scale: 0.98 }}
        transition={STACK_SPRING}
        onClick={onOpen}
        className="relative z-10 w-full text-left rounded-2xl elevated-surface bg-surface-elevated p-4 sm:p-5 space-y-4 cursor-pointer transition-colors hover:border-line-strong"
      >
        <ProjectPreviewFrame
          project={project}
          compact={!featuredWide}
          className={featuredWide ? "aspect-[16/9] w-full" : "aspect-[16/10] w-full"}
        />

        <div className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-medium tracking-[-0.02em] text-ink">
              {project.title}
            </h2>
            <span className="font-mono text-[11px] text-ink-muted shrink-0">
              {project.dateLabel}
            </span>
          </div>
          <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
            {project.summary}
          </p>
          <div className="flex items-center justify-between pt-2 text-xs font-medium text-ink-muted">
            <span>{project.category}</span>
            <span className="group-hover:text-ink transition-colors">
              Open story →
            </span>
          </div>
        </div>
      </motion.button>
    </div>
  );
}
