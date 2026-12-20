import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { plainProjects } from "../../data/conceptsData";

/**
 * Piece 6 (Index): leaves the heading outside the aligned list of all 6 shipped projects.
 */
export function ProjectIndex() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="index" className="piece-6 scroll-mt-10" aria-labelledby="index-heading">
      <div className="heading space-y-3">
        <h2 id="index-heading" className="heading">
          All work
        </h2>
        <p className="text-base text-ink-secondary leading-relaxed font-normal max-w-[30ch]">
          Six shipped projects with direct source links. Mahmud Tella builds
          both the interface and the backend rules behind each one.
        </p>
      </div>

      <div className="records w-full divide-y divide-line border-t border-b border-line">
        {plainProjects.map((project) => {
          const isOpen = openId === project.id;
          return (
            <div key={project.id} className="py-4 sm:py-5">
              <div className="grid grid-cols-12 gap-3 items-baseline">
                <div className="col-span-7 sm:col-span-5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggle(project.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 text-left text-lg sm:text-xl font-medium text-ink hover:text-accent transition-colors cursor-pointer"
                  >
                    <span>{project.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-ink-muted transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <p className="text-sm text-ink-muted mt-0.5 sm:hidden">
                    {project.category}, {project.dateLabel}
                  </p>
                </div>

                <p className="hidden sm:block sm:col-span-4 text-sm text-ink-secondary">
                  {project.category}
                </p>

                <div className="col-span-5 sm:col-span-3 flex items-baseline justify-end gap-4 text-sm">
                  <span className="hidden sm:inline text-ink-muted tabular-nums">
                    {project.dateLabel}
                  </span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink underline underline-offset-4 hover:text-accent shrink-0"
                  >
                    <span>Code</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {isOpen && (
                <div className="pt-4 mt-3 border-t border-line/70 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm leading-relaxed">
                  <div className="space-y-1">
                    <p className="font-medium text-ink">Problem</p>
                    <p className="text-ink-secondary">{project.problem}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-medium text-ink">What I built</p>
                    <p className="text-ink-secondary">{project.whatIBuilt}</p>
                  </div>
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-ink-muted">
                      Tools: {project.tools.join(", ")}
                    </p>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ts-button-link text-sm"
                      >
                        <span>Open live app</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
