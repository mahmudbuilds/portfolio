import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Code2 } from "lucide-react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";

interface SpaceWorkProps {
  activeIndex: number;
  onActiveChange: (index: number) => void;
}

const ORBIT_LABELS = [
  "OCTAHEDRON",
  "DODECAHEDRON",
  "HARMONIC KNOT",
  "LOCKED CUBE",
  "ICOSPHERE",
  "TORUS RING",
];

function ProjectTransmissionCard({
  project,
  index,
  isActive,
  onSelect,
  cardRef,
}: {
  project: PlainProject;
  index: number;
  isActive: boolean;
  onSelect: () => void;
  cardRef: (el: HTMLElement | null) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article
      ref={cardRef}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      className={`group rounded-2xl p-6 sm:p-8 transition-[border-color,background-color,box-shadow] duration-500 ${
        isActive ? "space-card space-card-active" : "space-card"
      }`}
    >
      {/* Card telemetry strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/12 font-mono text-[11px] uppercase tracking-[0.14em] tnum">
        <div className="flex items-center gap-3 text-white/65">
          <span className="text-white font-medium">ORBIT 0{index + 1}</span>
          <span>/</span>
          <span>{project.dateLabel}</span>
          <span>·</span>
          <span>{project.category}</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`w-1.5 h-1.5 rounded-full transition-opacity ${
              isActive ? "bg-white opacity-100" : "bg-white/40 opacity-50"
            }`}
            aria-hidden="true"
          />
          <span className={isActive ? "text-white" : "text-white/50"}>
            {isActive ? `TRACKING · ${ORBIT_LABELS[index]}` : project.status}
          </span>
        </div>
      </div>

      {/* Title & summary */}
      <div className="mt-6 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="font-display font-semibold text-white tracking-[-0.03em] leading-none text-3xl sm:text-4xl">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-white/50">{project.releaseTag}</span>
        </div>
        <p className="text-base sm:text-lg text-white/85 leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Monochrome preview or code-rule frame */}
      <div className="mt-6">
        {project.screenshot ? (
          <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black aspect-[16/10]">
            <img
              src={project.screenshot}
              alt={project.screenshotAlt ?? `${project.title} interface preview`}
              loading="lazy"
              className="w-full h-full object-cover object-top space-mono-media group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="rounded-xl border border-white/15 bg-black/80 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white/55">
              <span>{project.ruleSnippet.label}</span>
              <span>{project.artifactCard.title}</span>
            </div>
            <pre className="text-xs sm:text-[13px] text-white/85 leading-relaxed overflow-x-auto">
              <code>{project.ruleSnippet.lines.join("\n")}</code>
            </pre>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10">
              {project.artifactCard.lines.map((line) => (
                <div key={line.label} className="space-y-0.5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                    {line.label}
                  </p>
                  <p className="text-xs text-white/85">{line.value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Highlights */}
      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {project.highlights.map((item) => (
          <li
            key={item}
            className="rounded-lg border border-white/12 bg-white/[0.02] px-3.5 py-2.5 text-xs text-white/80 leading-snug"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Expandable mission details */}
      <div className="mt-5">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          <span>{expanded ? "Hide architecture notes" : "Read architecture notes"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>

        {expanded && (
          <div className="mt-4 pt-4 border-t border-white/12 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/75 leading-relaxed">
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                Problem
              </p>
              <p>{project.problem}</p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                What I built
              </p>
              <p>{project.whatIBuilt}</p>
            </div>
            <div className="space-y-1 sm:col-span-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                Tradeoff & speed note
              </p>
              <p>
                {project.tradeoff} {project.speedNote}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Tools + action links */}
      <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[11px] text-white/70 border border-white/15 px-2.5 py-1 rounded-md"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-white text-black text-xs font-mono uppercase tracking-[0.08em] font-medium hover:bg-white/90 transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-white/25 text-white text-xs font-mono uppercase tracking-[0.08em] hover:border-white/60 transition-colors"
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </article>
  );
}

export function SpaceWork({ activeIndex, onActiveChange }: SpaceWorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the card closest to the viewport center
        let bestIndex = -1;
        let bestRatio = 0;

        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio > bestRatio) {
            const idx = Number(entry.target.getAttribute("data-project-index"));
            if (!Number.isNaN(idx)) {
              bestRatio = entry.intersectionRatio;
              bestIndex = idx;
            }
          }
        }

        if (bestIndex >= 0) {
          onActiveChange(bestIndex);
        }
      },
      {
        rootMargin: "-22% 0px -38% 0px",
        threshold: [0.2, 0.45, 0.7],
      }
    );

    cardRefs.current.forEach((el, idx) => {
      if (el) {
        el.setAttribute("data-project-index", String(idx));
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [onActiveChange]);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Selected projects"
      className="relative px-5 sm:px-8 lg:px-12 py-24 sm:py-32 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="border-b border-white/15 pb-8 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              SECTOR 02 / SELECTED WORK
            </p>
            <h2 className="font-display font-semibold text-white tracking-[-0.035em] leading-[0.95] text-[clamp(2.4rem,6vw,5rem)]">
              Six systems in orbit
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/65 max-w-[40ch] lg:text-right">
            Six real products built from database rules to interfaces. Scroll through the list to lock onto each orbiting body.
          </p>
        </div>

        {/* Left 8-col project cards + Right 4-col sticky orbital telemetry legend (leaves space for the 3D orbit behind) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-8">
            {plainProjects.map((project, index) => (
              <ProjectTransmissionCard
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                onSelect={() => onActiveChange(index)}
                cardRef={(el) => {
                  cardRefs.current[index] = el;
                }}
              />
            ))}
          </div>

          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="space-card rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/55 border-b border-white/12 pb-3">
                <span>Orbital tracker</span>
                <span className="tnum">06 BODIES</span>
              </div>

              <ol className="space-y-1.5">
                {plainProjects.map((project, index) => {
                  const locked = activeIndex === index;
                  return (
                    <li key={project.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onActiveChange(index);
                          cardRefs.current[index]?.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                          });
                        }}
                        className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          locked
                            ? "bg-white text-black"
                            : "text-white/65 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-[11px] tnum opacity-65">
                            0{index + 1}
                          </span>
                          <span className="text-sm font-medium truncate">{project.title}</span>
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] shrink-0 opacity-75">
                          {ORBIT_LABELS[index]}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
