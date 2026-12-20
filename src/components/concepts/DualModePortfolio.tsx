import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, FileText, Copy, Check, Sun, Moon } from "lucide-react";
import {
  plainBio,
  plainProjects,
  plainStory,
  plainNow,
  plainStackGroups,
  type PlainProject,
} from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";
import { SimpleFooter } from "../shared/SimpleFooter";
import { ProfileAvatar } from "../shared/ProfileAvatar";
import { LiquidMetalButton } from "../shared/LiquidMetalButton";
import { copyToClipboard } from "../../utils/clipboard";
import type { AppRoute } from "../../utils/router";
import type { Theme } from "../../hooks/useTheme";
import { SNAPPY_SPRING, TIGHT_SPRING, SMOOTH_EASE } from "../../utils/motion";

type ViewMode = "simple" | "details";

interface DualModePortfolioProps {
  theme: Theme;
  onToggleTheme: () => void;
  onNavigate: (next: AppRoute) => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function DualModePortfolio({
  theme,
  onToggleTheme,
  onNavigate,
  onOpenResume,
}: DualModePortfolioProps) {
  const [mode, setMode] = useState<ViewMode>("simple");
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopiedHeroEmail(true);
      setTimeout(() => setCopiedHeroEmail(false), 2000);
    }
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "simple" ? "details" : "simple"));
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Calm sticky top bar with one clear toggle */}
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-ink whitespace-nowrap"
            >
              <ProfileAvatar size="xs" />
              <span className="hidden xs:inline sm:inline">{plainBio.name}</span>
            </a>
            <nav
              aria-label="Page sections"
              className="hidden md:flex items-center gap-5 text-xs font-medium text-ink-muted"
            >
              <a href="#work" className="hover:text-ink transition-colors">
                Work
              </a>
              <a href="#about" className="hover:text-ink transition-colors">
                About
              </a>
              <a href="#tools" className="hover:text-ink transition-colors">
                Tools
              </a>
            </nav>
          </div>

          <div
            role="tablist"
            aria-label="Choose how much detail to show"
            className="inline-flex items-center p-1 rounded-full border border-line bg-surface shrink-0"
          >
            {(
              [
                { id: "simple", label: "Simple" },
                { id: "details", label: "Details" },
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
                  className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="w-8 h-8 rounded-full border border-line hover:border-line-strong flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-24 sm:space-y-28"
      >
        {/* Hero */}
        <section className="max-w-2xl space-y-7">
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
              initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4, y: 8 }}
              animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
              exit={{ clipPath: "inset(100% 0 0 0)", opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: SMOOTH_EASE }}
              className="space-y-4"
            >
              <MaskedHeading
                as="h1"
                className="text-[clamp(2.45rem,6vw,4.25rem)] leading-[1.04] tracking-[-0.035em] font-medium text-ink"
              >
                {mode === "simple"
                  ? "I build clean, fast web apps."
                  : "How my apps work inside."}
              </MaskedHeading>
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[54ch]">
                {mode === "simple"
                  ? "I work with remote teams from Nigeria. Use the switch at the top to see the problem behind each project and how I fixed it."
                  : "Same projects, shown with simple 3-step flows so you can see the problem, the fix, and the result at a glance."}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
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
                onClick={toggleMode}
                ariaLabel={mode === "simple" ? "Switch to Details view" : "Switch to Simple view"}
                title={mode === "simple" ? "Show project details" : "Show simple view"}
              />
            </div>

            <a
              href="#about"
              className="inline-flex items-center gap-1 text-ink font-medium clean-link"
            >
              <span>About me</span>
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="work" className="space-y-16 sm:space-y-20 scroll-mt-24" aria-label="Selected work">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-6 border-b border-line">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Projects
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              {mode === "simple"
                ? "Quick overview"
                : "Problem, fix, and 3-step flow"}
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

        {/* About me */}
        <section id="about" className="border-t border-line pt-16 sm:pt-20 scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
                  About me
                </h2>
                <p className="text-lg text-ink leading-snug max-w-[46ch]">
                  {plainStory.lead}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[60ch]">
                {plainStory.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <ol className="pt-4 space-y-4 border-l border-line pl-5">
                {plainStory.chapters.map((chapter) => (
                  <li key={chapter.period} className="relative space-y-0.5">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 w-2 h-2 rounded-full bg-ink border-2 border-paper"
                    />
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="font-mono text-xs text-ink-muted tabular-nums">
                        {chapter.period}
                      </span>
                      <span className="text-sm font-medium text-ink">
                        {chapter.title}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {chapter.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface-elevated p-6 space-y-5">
                <div className="flex items-center gap-3.5 pb-4 border-b border-line">
                  <ProfileAvatar size="md" />
                  <div className="space-y-0.5 min-w-0">
                    <h3 className="text-sm font-medium text-ink">At a glance</h3>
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
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="border-t border-line pt-16 sm:pt-20 space-y-10 scroll-mt-24">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Tools I use
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Grouped by what they do, along with the projects where I used them.
            </p>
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

                <ul className="space-y-4">
                  {group.tools.map((tool) => (
                    <li key={tool.name} className="space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-ink">
                          {tool.name}
                        </span>
                        <span className="font-mono text-[10px] text-ink-muted text-right">
                          {tool.usedIn}
                        </span>
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {tool.plainRole}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <SimpleFooter
          onOpenResume={onOpenResume}
          onOpenConcepts={() => onNavigate("/concepts")}
        />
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
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 text-xs font-mono text-ink-muted">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.dateLabel}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            {project.title}
          </h3>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {mode === "simple" ? (
            <motion.div
              key="simple-text"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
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
              key="details-text"
              initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              transition={{ duration: 0.24, ease: SMOOTH_EASE }}
              className="space-y-3.5"
            >
              <div className="space-y-1">
                <p className="text-xs font-medium text-ink">Problem</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-ink">How I fixed it</p>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {project.whatIBuilt}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-5 pt-1 text-sm font-medium">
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

      {/* Visual Column */}
      <div
        className={`lg:col-span-7 ${reversed ? "lg:order-1" : "lg:order-2"}`}
      >
        <motion.div layout transition={SNAPPY_SPRING} className="relative">
          <AnimatePresence mode="wait" initial={false}>
            {mode === "simple" ? (
              <motion.div
                key="simple-visual"
                initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0.2, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
              >
                <ProjectPreviewFrame
                  project={project}
                  className="aspect-[16/10] w-full shadow-xs"
                />
              </motion.div>
            ) : (
              <motion.div
                key="details-visual"
                initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0.2, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-7 space-y-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-ink">How it works in 3 steps</span>
                  <span className="font-mono text-ink-muted truncate">
                    {project.tools.slice(0, 3).join(", ")}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.nodes.slice(0, 3).map((node, i) => (
                    <div
                      key={node.id}
                      className="rounded-xl bg-surface border border-line p-4 space-y-1.5"
                    >
                      <span className="font-mono text-[10px] text-ink-muted block">
                        Step {i + 1}
                      </span>
                      <p className="text-sm font-medium text-ink">
                        {node.title}
                      </p>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {node.shortNote}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-ink-muted pt-3 border-t border-line">
                  Key takeaway: <span className="text-ink">{project.speedNote}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.article>
  );
}
