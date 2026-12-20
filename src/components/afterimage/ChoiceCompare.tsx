import { useState } from "react";
import { seamProjects } from "../../data/afterimageData";

type CompareView = "screen" | "rule";

/**
 * Piece 3 (Choice): keeps one project in place beside its internal rule at matching scale.
 * Visitors can switch projects or toggle the preview between the live screen and the rule behind it.
 */
export function ChoiceCompare() {
  const [projectId, setProjectId] = useState<"rumi" | "vesper" | "resonance">("rumi");
  const [view, setView] = useState<CompareView>("screen");

  const project =
    seamProjects.find((item) => item.id === projectId) ?? seamProjects[0];

  return (
    <section
      id="compare"
      className="piece-3 scroll-mt-10"
      aria-labelledby="compare-heading"
    >
      <div className="heading space-y-4">
        <h2 id="compare-heading" className="heading">
          Same project, two views.
        </h2>
        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[56ch] font-normal">
          {project.difference}
        </p>

        <div
          className="flex flex-wrap items-center gap-2 pt-1"
          role="group"
          aria-label="Choose project to compare"
        >
          {seamProjects.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setProjectId(item.id)}
              aria-pressed={item.id === project.id}
              className="ts-button-quiet"
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      {/* Left: crisp uncropped screen or full rule view — never slices text in half */}
      <div className="other space-y-3">
        <div className="w-full min-h-[16rem] sm:aspect-[16/10] border border-line bg-surface-elevated overflow-hidden flex flex-col">
          {view === "screen" ? (
            <picture className="block w-full h-full flex-1">
              <source srcSet={project.screenshotWebp} type="image/webp" />
              <img
                src={project.screenshotPng}
                alt={project.screenshotAlt}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top block"
              />
            </picture>
          ) : (
            <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-center gap-4 bg-surface-elevated text-ink">
              <h3 className="text-xl sm:text-2xl font-semibold text-ink">
                {project.ruleTitle}
              </h3>
              <ol className="space-y-3 text-sm sm:text-base text-ink-secondary leading-relaxed list-decimal pl-5 max-w-[46ch]">
                {project.ruleLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Toggle between screen and rule"
        >
          <button
            type="button"
            onClick={() => setView("screen")}
            aria-pressed={view === "screen"}
            className="ts-button-quiet"
          >
            Finished screen
          </button>
          <button
            type="button"
            onClick={() => setView("rule")}
            aria-pressed={view === "rule"}
            className="ts-button-quiet"
          >
            Rule behind it
          </button>
        </div>
      </div>

      {/* Right: always shows the matching counterpart summary at equal scale */}
      <div className="work bg-surface border border-line p-6 sm:p-8 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-ink">
              {view === "screen" ? project.ruleTitle : "What users see"}
            </h3>
            {view === "screen" ? (
              <ol className="space-y-2.5 text-sm sm:text-base text-ink-secondary leading-relaxed list-decimal pl-5">
                {project.ruleLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            ) : (
              <p className="text-base text-ink-secondary leading-relaxed">
                {project.screenNote}
              </p>
            )}
          </div>

          <div className="space-y-1.5 pt-4 border-t border-line">
            <p className="text-sm font-semibold text-ink">Tradeoff</p>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              {project.tradeoff}
            </p>
          </div>
        </div>

        <p className="text-sm text-ink-muted pt-4 border-t border-line">
          {project.title}: {project.tools.join(", ")}.
        </p>
      </div>
    </section>
  );
}
