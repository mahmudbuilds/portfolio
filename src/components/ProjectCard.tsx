import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Project } from "../types";
import { InventryDiagram } from "./InventryDiagram";
import { EDITORIAL_EASE, SNAPPY_SPRING } from "../utils/motion";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "index";
  spreadIndex?: number;
}

export function ProjectCard({
  project,
  variant = "index",
  spreadIndex = 0,
}: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const archPanelId = `arch-notes-${project.id}`;
  const webpScreenshot = project.screenshot?.replace(/\.png$/i, ".webp");

  const { scrollYProgress } = useScroll({
    target: mediaRef,
    offset: ["start end", "end start"],
  });

  // Gentle scroll-coupled settling scale on flagship media frames
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1.0, 1.02]);

  const hasDistinctLive =
    Boolean(project.liveUrl) &&
    project.liveUrl !== project.githubUrl &&
    !project.liveUrl!.includes("github.com");

  if (variant === "featured") {
    const isReversed = spreadIndex % 2 === 1;

    return (
      <article
        id={`project-${project.id}`}
        className="group rounded-2xl bg-surface border border-line overflow-hidden transition-colors duration-300 hover:border-line-strong scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Media Stage: 7 columns, alternates left/right for scroll rhythm */}
          <div
            ref={mediaRef}
            className={`lg:col-span-7 relative border-b lg:border-b-0 border-line overflow-hidden bg-paper ${
              isReversed ? "lg:order-2 lg:border-l" : "lg:border-r"
            }`}
          >
            {project.screenshot ? (
              <div className="w-full h-full p-4 sm:p-6 lg:p-8 bg-surface/60 dark:bg-stage flex items-center justify-center">
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden border border-line dark:border-stage-line bg-paper">
                  <picture>
                    {webpScreenshot && webpScreenshot !== project.screenshot && (
                      <source srcSet={webpScreenshot} type="image/webp" />
                    )}
                    <motion.img
                      src={project.screenshot}
                      alt={
                        project.screenshotAlt ??
                        `${project.title} application interface`
                      }
                      width={1280}
                      height={800}
                      loading={spreadIndex === 0 ? "eager" : "lazy"}
                      decoding="async"
                      style={prefersReducedMotion ? undefined : { scale: imageScale }}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </picture>
                </div>
              </div>
            ) : project.diagram === "inventry-locking" ? (
              <div className="w-full h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[420px] flex">
                <InventryDiagram />
              </div>
            ) : null}
          </div>

          {/* Editorial Specification Column: 5 columns */}
          <div
            className={`lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-9 space-y-6 ${
              isReversed ? "lg:order-1" : ""
            }`}
          >
            <div className="space-y-5">
              {/* Category + Links Header */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: project.accentHex }}
                    aria-hidden="true"
                  />
                  <span>{project.category}</span>
                </div>

                <div className="flex items-center gap-3.5 text-[13px]">
                  {hasDistinctLive && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit live site for ${project.title}`}
                      className="editorial-link gap-1 text-ink font-medium hover:text-accent transition-colors min-h-[40px]"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View source code for ${project.title}`}
                    className="editorial-link gap-1 text-ink-secondary hover:text-ink transition-colors min-h-[40px]"
                  >
                    <span>Source</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Bold Serif Title & Outcome Summary */}
              <div className="space-y-3">
                <h3 className="font-serif text-3xl sm:text-[2.25rem] leading-[1.08] tracking-[-0.025em] font-normal text-ink text-balance">
                  {project.title}
                </h3>
                <p className="text-[15px] sm:text-base font-medium text-ink-secondary leading-snug">
                  {project.tagline}
                </p>
                <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Engineering Spec Ledger */}
              {project.metrics.length > 0 && (
                <dl className="grid grid-cols-3 gap-3 pt-5 border-t border-line">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="space-y-1 min-w-0">
                      <dt className="text-[11px] font-mono uppercase tracking-[0.05em] text-ink-muted truncate">
                        {metric.label}
                      </dt>
                      <dd className="text-xs sm:text-[13px] font-medium text-ink leading-snug">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Footer: Tech Stack & Spring-Animated Architecture Drawer */}
            <div className="space-y-2.5 pt-5 border-t border-line">
              <p className="text-xs sm:text-[13px] font-mono text-ink-muted leading-relaxed">
                {project.stack.join(" · ")}
              </p>

              <div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  transition={SNAPPY_SPRING}
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  aria-controls={archPanelId}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:text-accent transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>
                    {expanded ? "Hide architecture notes" : "Architecture notes"}
                  </span>
                  <motion.span
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={SNAPPY_SPRING}
                    className="inline-flex"
                  >
                    <ChevronDown
                      className="w-3.5 h-3.5 text-ink-muted"
                      aria-hidden="true"
                    />
                  </motion.span>
                </motion.button>

                <motion.div
                  id={archPanelId}
                  initial={false}
                  animate={{
                    height: expanded ? "auto" : 0,
                    opacity: expanded ? 1 : 0,
                  }}
                  transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                  aria-hidden={!expanded}
                  className="overflow-hidden"
                >
                  <div className="mt-2 pt-3 pl-4 border-l border-line-strong space-y-3 text-[13px] leading-relaxed text-ink-secondary">
                    <div>
                      <span className="font-medium text-ink block mb-0.5">
                        System design
                      </span>
                      <p className="text-ink-muted">
                        {project.architecture.clientArchitecture}{" "}
                        {project.architecture.backendArchitecture}
                      </p>
                    </div>

                    <div>
                      <span className="font-medium text-ink block mb-0.5">
                        Key challenge
                      </span>
                      <p className="text-ink-muted">
                        {project.architecture.keyTechnicalChallenge}
                      </p>
                    </div>

                    <div>
                      <span className="font-medium text-ink block mb-0.5">
                        Solution
                      </span>
                      <p className="text-ink-secondary">
                        {project.architecture.solutionEngineered}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      id={`project-${project.id}`}
      className="group py-8 sm:py-9 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors duration-250 hover:bg-surface/65 grid grid-cols-1 md:grid-cols-[13.5rem_1fr] lg:grid-cols-[15rem_1fr] gap-5 md:gap-10 lg:gap-12 scroll-mt-24"
    >
      {/* Left Metadata & Links Column */}
      <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-3 md:gap-3 md:pt-1">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-mono text-ink-muted">
            <span
              className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
              style={{ backgroundColor: project.accentHex }}
              aria-hidden="true"
            />
            <span>{project.category}</span>
          </div>
          {project.metrics[0] && (
            <p className="text-[13px] text-ink font-medium">
              {project.metrics[0].value}
            </p>
          )}
        </div>

        <div className="flex items-center md:flex-col md:items-start gap-4 md:gap-0.5 text-[13px]">
          {hasDistinctLive && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit live site for ${project.title}`}
              className="editorial-link gap-1 text-ink font-medium hover:text-accent transition-colors min-h-[40px] md:min-h-[34px]"
            >
              <span>Live site</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
            </a>
          )}

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code for ${project.title}`}
            className="editorial-link gap-1 text-ink-secondary hover:text-ink transition-colors min-h-[40px] md:min-h-[34px]"
          >
            <span>Source</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right Content Column + Balanced Proof Visual or Spec Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_19rem] gap-6 lg:gap-8 items-start">
        <div className="space-y-3 max-w-[56ch]">
          <div>
            <h3 className="font-serif text-2xl sm:text-[1.75rem] leading-tight tracking-[-0.02em] font-normal text-ink group-hover:text-accent transition-colors text-balance">
              {project.title}
            </h3>
            <p className="text-sm sm:text-[15px] font-medium text-ink-secondary mt-1.5 leading-snug">
              {project.tagline}
            </p>
          </div>

          <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
            {project.description}
          </p>

          <p className="text-xs sm:text-[13px] font-mono text-ink-muted leading-relaxed pt-0.5">
            {project.stack.join(" · ")}
          </p>

          <div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              transition={SNAPPY_SPRING}
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls={archPanelId}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors cursor-pointer min-h-[44px]"
            >
              <span>
                {expanded ? "Hide architecture notes" : "Architecture notes"}
              </span>
              <motion.span
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={SNAPPY_SPRING}
                className="inline-flex"
              >
                <ChevronDown
                  className="w-3.5 h-3.5 text-ink-muted"
                  aria-hidden="true"
                />
              </motion.span>
            </motion.button>

            <motion.div
              id={archPanelId}
              initial={false}
              animate={{
                height: expanded ? "auto" : 0,
                opacity: expanded ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              aria-hidden={!expanded}
              className="overflow-hidden"
            >
              <div className="mt-2 pt-2 pl-4 border-l border-line-strong space-y-3 text-[13px] leading-relaxed text-ink-secondary">
                <div>
                  <span className="font-medium text-ink block mb-0.5">
                    System design
                  </span>
                  <p className="text-ink-muted">
                    {project.architecture.clientArchitecture}{" "}
                    {project.architecture.backendArchitecture}
                  </p>
                </div>

                <div>
                  <span className="font-medium text-ink block mb-0.5">
                    Key challenge
                  </span>
                  <p className="text-ink-muted">
                    {project.architecture.keyTechnicalChallenge}
                  </p>
                </div>

                <div>
                  <span className="font-medium text-ink block mb-0.5">
                    Solution
                  </span>
                  <p className="text-ink-secondary">
                    {project.architecture.solutionEngineered}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Proof Column: Screenshot when available, or Structured System Specs */}
        {project.screenshot ? (
          <div className="aspect-[16/10] w-full max-w-md lg:max-w-none rounded-xl border border-line bg-surface overflow-hidden">
            <picture>
              {webpScreenshot && webpScreenshot !== project.screenshot && (
                <source srcSet={webpScreenshot} type="image/webp" />
              )}
              <img
                src={project.screenshot}
                alt={project.screenshotAlt ?? `${project.title} application interface`}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </picture>
          </div>
        ) : (
          <dl className="rounded-xl border border-line bg-paper/75 p-4 space-y-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-baseline justify-between gap-3 border-b last:border-b-0 border-line/70 pb-2.5 last:pb-0"
              >
                <dt className="text-[11px] font-mono uppercase tracking-[0.06em] text-ink-muted">
                  {metric.label}
                </dt>
                <dd className="text-xs font-mono font-medium text-ink text-right">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
