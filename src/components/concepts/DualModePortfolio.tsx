import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowRight, FileText, Copy, Check } from "lucide-react";
import {
  plainBio,
  plainProjects,
  plainStory,
  plainNow,
  plainPrinciples,
  plainStackGroups,
  type PlainProject,
} from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { SimpleFooter } from "../shared/SimpleFooter";
import { ProfileAvatar } from "../shared/ProfileAvatar";
import { LiquidMetalButton } from "../shared/LiquidMetalButton";
import { copyToClipboard } from "../../utils/clipboard";
import { SNAPPY_SPRING, TIGHT_SPRING, SMOOTH_EASE } from "../../utils/motion";

type ViewMode = "product" | "systems";

interface DualModePortfolioProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function DualModePortfolio({ onOpenResume }: DualModePortfolioProps) {
  const [mode, setMode] = useState<ViewMode>("product");
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopiedHeroEmail(true);
      setTimeout(() => setCopiedHeroEmail(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Clean top bar with anchors + the signature segmented toggle */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-ink whitespace-nowrap"
            >
              <ProfileAvatar size="xs" />
              <span>{plainBio.name}</span>
            </a>
            <nav
              aria-label="Page sections"
              className="hidden md:flex items-center gap-5 text-xs font-medium text-ink-muted"
            >
              <a href="#work" className="hover:text-ink transition-colors">
                Work
              </a>
              <a href="#story" className="hover:text-ink transition-colors">
                Story
              </a>
              <a href="#stack" className="hover:text-ink transition-colors">
                Stack
              </a>
            </nav>
          </div>

          <div
            role="tablist"
            aria-label="Choose portfolio view"
            className="inline-flex items-center p-1 rounded-full border border-line bg-surface shrink-0"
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
                  className={`relative px-2.5 sm:px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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

      <main
        id="top"
        className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-24 sm:space-y-28"
      >
        {/* Hero */}
        <section className="max-w-3xl space-y-7">
          <div className="flex items-center gap-3.5">
            <ProfileAvatar size="md" />
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-ink">{plainBio.name}</p>
              <p className="text-xs font-mono text-ink-muted">
                {plainBio.handle} · {plainBio.location}
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4, y: 10 }}
              animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
              exit={{ clipPath: "inset(100% 0 0 0)", opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: SMOOTH_EASE }}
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
                  ? "I build complete web products for remote teams — from calm screens people enjoy using to the quiet rules protecting their data. Flip the toggle above anytime to peek underneath."
                  : "Here’s the plain-English side of my work: how each app protects data, survives traffic spikes, and balances real trade-offs — without the usual jargon."}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1 text-sm">
            <div className="flex items-center gap-2.5">
              <LiquidMetalButton onClick={handleCopyEmail}>
                {copiedHeroEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </LiquidMetalButton>

              <LiquidMetalButton
                viewMode="icon"
                onClick={() => setMode(mode === "product" ? "systems" : "product")}
                ariaLabel={
                  mode === "product"
                    ? "Switch to Behind the scenes view"
                    : "Switch to Product view"
                }
                title={
                  mode === "product"
                    ? "Peek behind the scenes"
                    : "Back to finished apps"
                }
              />
            </div>

            <a
              href="#story"
              className="inline-flex items-center gap-1 text-ink font-medium clean-link"
            >
              <span>Read my story</span>
            </a>

            <button
              type="button"
              onClick={() => setMode(mode === "product" ? "systems" : "product")}
              className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors clean-link cursor-pointer"
            >
              <span>
                {mode === "product" ? "Peek behind the scenes" : "Back to finished apps"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Selected Work — morphs cleanly in place */}
        <section id="work" className="space-y-16 sm:space-y-20 scroll-mt-24" aria-label="Selected work">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-line">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Selected work
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              {mode === "product"
                ? "Showing finished screens & outcomes"
                : "Showing flows, saved data & trade-offs"}
            </p>
          </div>

          {plainProjects.map((project, index) => (
            <ProjectMorphRow
              key={project.id}
              project={project}
              mode={mode}
              reversed={index % 2 === 1}
              isFirst={index === 0}
            />
          ))}
        </section>

        {/* About & Personal Story — warm, honest narrative + "Right now" snapshot */}
        <section id="story" className="border-t border-line pt-16 sm:pt-20 space-y-16 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Story prose */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
                  {plainStory.heading}
                </h2>
                <p className="text-lg sm:text-xl text-ink leading-snug tracking-[-0.015em] max-w-[44ch]">
                  {plainStory.lead}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[62ch]">
                {plainStory.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2 text-sm font-medium">
                <a
                  href={plainBio.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="clean-link gap-1 text-ink"
                >
                  <span>Follow my work on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={plainBio.twitter}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="clean-link gap-1 text-ink-muted hover:text-ink transition-colors"
                >
                  <span>Find me on X</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right column: Right now + compact 3-chapter timeline */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-2xl border border-line bg-surface-elevated p-6 space-y-5">
                <div className="flex items-center gap-3.5 pb-4 border-b border-line">
                  <ProfileAvatar size="md" />
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-sm font-medium text-ink">Right now</h3>
                    <p className="text-xs font-mono text-ink-muted truncate">
                      {plainBio.name} · {plainBio.handle}
                    </p>
                  </div>
                </div>
                <dl className="divide-y divide-line text-sm">
                  {plainNow.map((item) => (
                    <div
                      key={item.label}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-ink-muted shrink-0">{item.label}</dt>
                      <dd className="text-ink text-right font-medium">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-medium text-ink">How it unfolded</h3>
                <ol className="space-y-5 border-l border-line pl-5">
                  {plainStory.chapters.map((chapter) => (
                    <li key={chapter.period} className="relative space-y-1">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-ink border-2 border-paper"
                      />
                      <span className="font-mono text-xs text-ink-muted tabular-nums block">
                        {chapter.period}
                      </span>
                      <p className="text-sm font-medium text-ink">
                        {chapter.title}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {chapter.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* 3 plain-language engineering principles — respond to the top toggle */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">
                How I like to build
              </h3>
              <p className="text-xs text-ink-muted">
                Three simple habits that guide every project above.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {plainPrinciples.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <h4 className="text-base font-medium leading-snug text-ink">
                      {item.title}
                    </h4>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.p
                        key={`${item.title}-${mode}`}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                        className="text-sm text-ink-secondary leading-relaxed"
                      >
                        {mode === "product" ? item.productView : item.systemsView}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-ink-muted hover:text-ink transition-colors w-fit"
                  >
                    <span>See {item.proof}</span>
                    <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Proof-Backed Tech Stack — grouped by role, zero icon walls */}
        <section id="stack" className="border-t border-line pt-16 sm:pt-20 space-y-10 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
                Tools I build with
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Instead of a wall of logos, here’s what I actually reach for,
                why it helps, and which project uses it.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMode(mode === "product" ? "systems" : "product")}
              className="text-xs font-medium text-ink-muted hover:text-ink transition-colors clean-link cursor-pointer w-fit shrink-0"
            >
              {mode === "product" ? "Show technical notes" : "Show plain summary"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plainStackGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-6 space-y-5"
              >
                <div className="space-y-1 pb-4 border-b border-line">
                  <h3 className="text-base font-medium text-ink">{group.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>

                <ul className="space-y-5">
                  {group.tools.map((tool) => (
                    <li key={tool.name} className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-ink">
                          {tool.name}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted text-right">
                          {tool.usedIn}
                        </span>
                      </div>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.p
                          key={`${tool.name}-${mode}`}
                          initial={{ opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -3 }}
                          transition={{ duration: 0.16, ease: SMOOTH_EASE }}
                          className="text-xs text-ink-secondary leading-relaxed"
                        >
                          {mode === "product" ? tool.plainRole : tool.systemsNote}
                        </motion.p>
                      </AnimatePresence>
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
  isFirst,
}: {
  project: PlainProject;
  mode: ViewMode;
  reversed: boolean;
  isFirst: boolean;
}) {
  return (
    <motion.article
      layout
      transition={SNAPPY_SPRING}
      className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
        isFirst ? "pt-0" : "border-t border-line pt-12"
      }`}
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
          <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            {project.title}
          </h3>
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

      {/* Visual Column */}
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
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-medium text-ink">How it flows</span>
                    <span className="font-mono text-ink-muted truncate">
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
