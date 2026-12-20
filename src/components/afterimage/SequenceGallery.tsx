import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { seamProjects } from "../../data/afterimageData";

/**
 * Piece 2 (Sequence): previews one live project above the full visual strip in reading order.
 */
export function SequenceGallery() {
  const [selectedId, setSelectedId] = useState<"rumi" | "vesper" | "resonance">("rumi");
  const active =
    seamProjects.find((project) => project.id === selectedId) ?? seamProjects[0];

  return (
    <section id="work" className="piece-2 scroll-mt-10" aria-labelledby="work-heading">
      <div className="work bg-surface border border-line overflow-hidden aspect-[16/10]">
        <picture className="block w-full h-full">
          <source srcSet={active.screenshotWebp} type="image/webp" />
          <img
            src={active.screenshotPng}
            alt={active.screenshotAlt}
            width={1280}
            height={800}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top block"
          />
        </picture>
      </div>

      <div className="context space-y-5 self-center lg:pl-4">
        <div className="space-y-1">
          <h2
            id="work-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-normal text-ink"
          >
            {active.title}
          </h2>
          <p className="text-sm text-ink-muted">
            {active.category}, {active.year}
          </p>
        </div>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
          {active.summary}
        </p>

        <p className="text-sm text-ink-muted">
          Built with {active.tools.join(", ")}.
        </p>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <a
            href={active.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-button-link"
          >
            <span>Open live app</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={active.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ts-button-link"
          >
            <span>Read source code</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className="records grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 pt-4"
        role="group"
        aria-label="Choose a live project to preview"
      >
        {seamProjects.map((project) => {
          const isSelected = project.id === active.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id)}
              aria-pressed={isSelected}
              className={`group text-left cursor-pointer border-b-2 pb-3 transition-colors ${
                isSelected
                  ? "border-ink"
                  : "border-transparent hover:border-line-strong"
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-surface border border-line mb-2.5">
                <picture className="block w-full h-full">
                  <source srcSet={project.screenshotWebp} type="image/webp" />
                  <img
                    src={project.screenshotPng}
                    alt={`${project.title} preview thumbnail`}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full object-cover object-top block transition-opacity ${
                      isSelected ? "opacity-100" : "opacity-75 group-hover:opacity-100"
                    }`}
                  />
                </picture>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-base font-medium text-ink">
                  {project.title}
                </span>
                <span className="text-sm text-ink-muted tabular-nums">
                  {project.year}
                </span>
              </div>
              <p className="text-sm text-ink-muted mt-0.5">{project.category}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
