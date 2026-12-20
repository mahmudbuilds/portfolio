import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";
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
import {
  EditorialRule,
  ScrollProgressBar,
  ScrollReveal,
  ParallaxFrame,
  ScrollTimelineLine,
} from "../MotionPrimitives";
import { copyToClipboard } from "../../utils/clipboard";
import type { Theme } from "../../hooks/useTheme";
import { SNAPPY_SPRING, TIGHT_SPRING, SMOOTH_EASE, EDITORIAL_EASE } from "../../utils/motion";

type ViewMode = "simple" | "details";

interface DualModePortfolioProps {
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function DualModePortfolio({
  theme,
  onToggleTheme,
  onOpenResume,
}: DualModePortfolioProps) {
  const [mode, setMode] = useState<ViewMode>("simple");
  const [copiedHeroEmail, setCopiedHeroEmail] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothHeroScroll = useSpring(heroScroll, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const heroY = useTransform(smoothHeroScroll, [0, 1], [0, -32]);
  const heroOpacity = useTransform(smoothHeroScroll, [0, 0.85], [1, 0.28]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        className={`sticky top-0 z-30 border-b transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "border-line bg-paper/92 shadow-[0_4px_20px_-14px_rgba(18,18,17,0.18)]"
            : "border-line/60 bg-paper/80"
        }`}
      >
        <ScrollProgressBar className="absolute top-0 left-0 right-0" />
        <div className="max-w-5xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-6 min-w-0">
            <a
              href="#top"
              className="text-xs sm:text-sm font-medium tracking-[-0.01em] text-ink whitespace-nowrap"
            >
              {plainBio.handle}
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
                  className={`relative px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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
        className="max-w-5xl mx-auto px-4 sm:px-8 pt-8 sm:pt-14 pb-6 space-y-12 sm:space-y-16"
      >
        {/* Hero */}
        <section ref={heroRef} className="max-w-2xl">
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="space-y-5 sm:space-y-6 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="flex items-center gap-3.5"
            >
              <ProfileAvatar size="md" />
              <div className="space-y-0.5">
                <p className="text-sm sm:text-base font-medium text-ink">{plainBio.name}</p>
                <p className="text-xs font-mono text-ink-muted">
                  {plainBio.location}
                </p>
              </div>
            </motion.div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.4, y: 8 }}
                animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1, y: 0 }}
                exit={{ clipPath: "inset(100% 0 0 0)", opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: SMOOTH_EASE }}
                className="space-y-3 sm:space-y-4"
              >
                <MaskedHeading
                  as="h1"
                  className="text-[clamp(2.15rem,6vw,4.25rem)] leading-[1.05] tracking-[-0.035em] font-medium text-ink"
                >
                  {mode === "simple"
                    ? "I build clean, fast web apps."
                    : "How my apps work inside."}
                </MaskedHeading>
                <p className="text-sm sm:text-lg text-ink-secondary leading-relaxed max-w-[54ch]">
                  {mode === "simple"
                    ? "I work with remote teams from Nigeria. Use the switch at the top to see the problem behind each project and how I fixed it."
                    : "Same projects, shown with simple 3-step flows so you can see the problem, the fix, and the result at a glance."}
                </p>
              </motion.div>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-4 pt-1 text-sm"
            >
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
            </motion.div>
          </motion.div>
        </section>

        {/* Projects */}
        <section id="work" className="scroll-mt-20" aria-label="Selected work">
          <ScrollReveal y={16} className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 sm:gap-2 pb-4 sm:pb-6">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Projects
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              {mode === "simple"
                ? "Quick overview"
                : "Problem, fix, and 3-step flow"}
            </p>
          </ScrollReveal>
          <EditorialRule />

          <div className="divide-y divide-line">
            {plainProjects.map((project, index) => (
              <ProjectMorphRow
                key={project.id}
                project={project}
                mode={mode}
                reversed={index % 2 === 1}
              />
            ))}
          </div>
        </section>

        {/* About me */}
        <section id="about" className="pt-10 sm:pt-14 scroll-mt-20">
          <EditorialRule className="bg-line mb-10 sm:mb-14" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <ScrollReveal className="space-y-2.5">
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
                  About me
                </h2>
                <p className="text-base sm:text-lg text-ink leading-snug max-w-[46ch]">
                  {plainStory.lead}
                </p>
              </ScrollReveal>

              <div className="space-y-3.5 text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[60ch]">
                {plainStory.paragraphs.map((para, idx) => (
                  <ScrollReveal key={para} delay={idx * 0.06} y={14}>
                    <p>{para}</p>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollTimelineLine className="pt-2">
                <ol className="space-y-4">
                  {plainStory.chapters.map((chapter, idx) => (
                    <motion.li
                      key={chapter.period}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.5, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                      className="relative space-y-0.5"
                    >
                      <motion.span
                        aria-hidden="true"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.35, delay: idx * 0.07 + 0.08, ease: EDITORIAL_EASE }}
                        className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-ink border-2 border-paper"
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
                    </motion.li>
                  ))}
                </ol>
              </ScrollTimelineLine>
            </div>

            <div className="lg:col-span-5">
              <ScrollReveal delay={0.12} y={24}>
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={SNAPPY_SPRING}
                  className="rounded-2xl border border-line bg-surface-elevated p-5 sm:p-6 space-y-4 shadow-[var(--card-shadow)]"
                >
                  <h3 className="text-sm font-medium text-ink pb-3 border-b border-line">
                    At a glance
                  </h3>
                  <dl className="divide-y divide-line text-sm">
                    {plainNow.map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.4, delay: 0.14 + idx * 0.05, ease: EDITORIAL_EASE }}
                        className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-ink-muted shrink-0">{item.label}</dt>
                        <dd className="text-ink text-right font-medium">
                          {item.value}
                        </dd>
                      </motion.div>
                    ))}
                  </dl>
                </motion.div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Tools */}
        <section id="tools" className="pt-10 sm:pt-14 space-y-6 sm:space-y-8 scroll-mt-20">
          <EditorialRule className="bg-line mb-10 sm:mb-14" />
          <ScrollReveal className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
              Tools I use
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Grouped by what they do, along with the projects where I used them.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {plainStackGroups.map((group, groupIdx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.55, delay: groupIdx * 0.08, ease: EDITORIAL_EASE }}
                className="rounded-2xl border border-line bg-surface-elevated p-4 sm:p-6 space-y-4 transition-shadow duration-300 hover:shadow-[var(--card-shadow-lg)]"
              >
                <div className="space-y-1 pb-3 border-b border-line">
                  <h3 className="text-base font-medium text-ink">{group.title}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {group.subtitle}
                  </p>
                </div>

                <ul className="space-y-3 sm:space-y-4">
                  {group.tools.map((tool, toolIdx) => (
                    <motion.li
                      key={tool.name}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.38,
                        delay: groupIdx * 0.08 + toolIdx * 0.04,
                        ease: EDITORIAL_EASE,
                      }}
                      className="space-y-1 rounded-lg -mx-2 px-2 py-1 transition-colors hover:bg-surface/80"
                    >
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
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center py-8 sm:py-12 first:pt-6 sm:first:pt-10 last:pb-0"
    >
      {/* Text Column */}
      <ScrollReveal
        delay={0.05}
        y={18}
        className={`lg:col-span-5 space-y-4 sm:space-y-5 ${reversed ? "lg:order-2" : "lg:order-1"}`}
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
                {project.highlights.map((h, idx) => (
                  <motion.span
                    key={h}
                    initial={{ opacity: 0, y: 6 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, delay: 0.08 + idx * 0.04, ease: EDITORIAL_EASE }}
                    className="px-2.5 py-1 rounded-full border border-line bg-surface text-xs text-ink-secondary"
                  >
                    {h}
                  </motion.span>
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
              className="clean-link gap-1 text-ink group"
            >
              <span>Live app</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="clean-link gap-1 text-ink-muted hover:text-ink transition-colors group"
          >
            <span>Code</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </ScrollReveal>

      {/* Visual Column */}
      <ParallaxFrame
        offset={26}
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
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                className="group"
              >
                <ProjectPreviewFrame
                  project={project}
                  className="aspect-[16/10] w-full shadow-xs transition-shadow duration-300 group-hover:shadow-[var(--card-shadow-lg)] [&_img]:group-hover:scale-[1.03]"
                />
              </motion.div>
            ) : (
              <motion.div
                key="details-visual"
                initial={{ opacity: 0.35, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0.2, clipPath: "inset(100% 0 0 0)" }}
                transition={{ duration: 0.3, ease: SMOOTH_EASE }}
                className="rounded-2xl border border-line bg-surface-elevated p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-[var(--card-shadow)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-ink">How it works in 3 steps</span>
                  <span className="font-mono text-ink-muted truncate">
                    {project.tools.slice(0, 3).join(", ")}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                  {project.nodes.slice(0, 3).map((node, i) => (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, delay: i * 0.06, ease: EDITORIAL_EASE }}
                      className="rounded-xl bg-surface border border-line p-3.5 sm:p-4 space-y-1.5"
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
                    </motion.div>
                  ))}
                </div>

                <p className="text-xs text-ink-muted pt-3 border-t border-line">
                  Key takeaway: <span className="text-ink">{project.speedNote}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </ParallaxFrame>
    </motion.article>
  );
}
