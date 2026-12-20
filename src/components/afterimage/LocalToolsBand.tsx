import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

/**
 * Piece 5 (New context): carries the scene edge to edge on a dark contrast band
 * to shift scale and rhythm, covering ResuMind and Flow Batch Automator.
 */
export function LocalToolsBand() {
  const [readMode, setReadMode] = useState<"column" | "horizontal">("column");

  return (
    <section
      id="local-tools"
      className="piece-5 scroll-mt-10"
      aria-labelledby="local-tools-heading"
    >
      <div className="work contrast-band px-5 sm:px-10 lg:px-16 py-12 sm:py-20 space-y-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <h2
              id="local-tools-heading"
              className="text-3xl sm:text-4xl font-semibold tracking-normal leading-[1.08] text-[var(--band-ink)]"
            >
              Nothing leaves your browser.
            </h2>
            <p className="text-sm font-medium text-[var(--band-muted)]">
              ResuMind runs fully in memory on your own device.
            </p>
            <p className="text-base text-[var(--band-secondary)] leading-relaxed">
              Standard PDF readers cut straight across two-column resumes and
              mash unrelated sentences together. ResuMind groups text blocks by
              position in memory and clears everything when the tab closes.
            </p>
            <a
              href="https://github.com/mahmudbuilds/ResuMind"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--band-ink)] underline underline-offset-4 font-medium hover:opacity-80 pt-1"
            >
              <span>Read ResuMind source</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-[var(--band-muted)]">
                Sample two-column resume excerpt
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Compare PDF reading order"
              >
                <button
                  type="button"
                  onClick={() => setReadMode("horizontal")}
                  aria-pressed={readMode === "horizontal"}
                  className={`px-3.5 py-2 text-sm font-medium border cursor-pointer transition-colors ${
                    readMode === "horizontal"
                      ? "bg-[var(--band-ink)] text-[var(--band-bg)] border-[var(--band-ink)]"
                      : "bg-transparent text-[var(--band-ink)] border-[var(--band-line)] hover:border-[var(--band-ink)]"
                  }`}
                >
                  Default reader
                </button>
                <button
                  type="button"
                  onClick={() => setReadMode("column")}
                  aria-pressed={readMode === "column"}
                  className={`px-3.5 py-2 text-sm font-medium border cursor-pointer transition-colors ${
                    readMode === "column"
                      ? "bg-[var(--band-ink)] text-[var(--band-bg)] border-[var(--band-ink)]"
                      : "bg-transparent text-[var(--band-ink)] border-[var(--band-line)] hover:border-[var(--band-ink)]"
                  }`}
                >
                  Column-aware read
                </button>
              </div>
            </div>

            <div className="border border-[var(--band-line)] p-5 sm:p-6 space-y-4 bg-black/15">
              {readMode === "horizontal" ? (
                <div className="space-y-3 text-sm sm:text-base text-[var(--band-secondary)] leading-relaxed font-mono">
                  <p>Experience — Software Engineer &nbsp;|&nbsp; Skills — TypeScript</p>
                  <p>Built checkout APIs in Django &nbsp;|&nbsp; React, PostgreSQL</p>
                  <p>Reduced overselling to zero &nbsp;|&nbsp; Remote, Nigeria</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm sm:text-base text-[var(--band-ink)] leading-relaxed">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[var(--band-muted)]">Column 1 · Experience</p>
                    <p>Software Engineer</p>
                    <p>Built checkout APIs in Django</p>
                    <p>Reduced overselling to zero</p>
                  </div>
                  <div className="space-y-1.5 sm:border-l sm:border-[var(--band-line)] sm:pl-6">
                    <p className="text-xs text-[var(--band-muted)]">Column 2 · Skills & Base</p>
                    <p>TypeScript, React, PostgreSQL</p>
                    <p>Remote, Nigeria</p>
                  </div>
                </div>
              )}

              <p className="text-sm text-[var(--band-muted)] pt-3 border-t border-[var(--band-line)]">
                {readMode === "horizontal"
                  ? "Scrambled output: unrelated columns merge onto the same line, hurting keyword matching."
                  : "Clean output: each column is reconstructed in natural top-to-bottom order inside browser memory."}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Inset caption introducing Flow Batch Automator */}
      <div className="context px-5 sm:px-0 pt-2 space-y-3">
        <p className="text-base sm:text-lg text-ink font-medium">
          Flow Batch Automator saves files directly to your folder.
        </p>
        <p className="text-base text-ink-secondary leading-relaxed">
          A Chrome Manifest V3 extension with an isolated side panel. It runs a
          prompt queue in order, grabs full 2K and 4K media, and writes unique
          filenames straight into one folder you approve — with zero Save As
          pop-ups.
        </p>
        <a
          href="https://github.com/mahmudbuilds/flow-batch-automator"
          target="_blank"
          rel="noopener noreferrer"
          className="ts-button-link"
        >
          <span>Read extension source</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
