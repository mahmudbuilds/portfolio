import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { plainProjects } from "../../data/conceptsData";
import { shortlistGroups, shortlistReasons } from "../../data/afterimageData";

/**
 * Piece 8 (Shortlist): lets hiring teams filter recommended projects by role focus.
 * Holds the controls directly underneath the shortlist result.
 */
export function RoleShortlist() {
  const [groupId, setGroupId] = useState<"frontend" | "fullstack" | "reliability">("fullstack");

  const activeGroup =
    shortlistGroups.find((g) => g.id === groupId) ?? shortlistGroups[1];

  const matchedProjects = activeGroup.projectIds
    .map((id) => plainProjects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      id="shortlist"
      className="piece-8 scroll-mt-10"
      aria-labelledby="shortlist-heading"
    >
      <div className="work bg-surface border border-line p-5 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-line pb-4">
          <h2
            id="shortlist-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-normal text-ink"
          >
            {activeGroup.label}
          </h2>
          <p className="text-sm text-ink-muted max-w-[44ch]">
            Shortlist: {activeGroup.focus}
          </p>
        </div>

        <ul className="divide-y divide-line">
          {matchedProjects.map((project) => (
            <li
              key={project.id}
              className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
            >
              <span className="sm:col-span-3 text-lg font-medium text-ink">
                {project.title}
              </span>
              <span className="sm:col-span-6 text-sm sm:text-base text-ink-secondary leading-relaxed">
                {shortlistReasons[project.id]}
              </span>
              <div className="sm:col-span-3 flex items-center sm:justify-end gap-4 text-sm">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink underline underline-offset-4 hover:text-accent"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-muted underline underline-offset-4 hover:text-ink"
                >
                  <span>Code</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Control held under the result */}
      <div className="action space-y-2">
        <p className="text-sm text-ink-muted">Switch shortlist by what your team needs:</p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter recommended projects by role focus"
        >
          {shortlistGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setGroupId(group.id)}
              aria-pressed={group.id === activeGroup.id}
              className="ts-button-quiet"
            >
              {group.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
