import { motion } from "motion/react";
import { ArrowUpRight, Sun, Moon, FileText } from "lucide-react";
import { conceptsMeta, plainBio } from "../../data/conceptsData";
import { MaskedHeading } from "../shared/MaskedHeading";
import { SimpleFooter } from "../shared/SimpleFooter";
import { ProfileAvatar } from "../shared/ProfileAvatar";
import { LiquidMetalButton } from "../shared/LiquidMetalButton";
import type { AppRoute } from "../../utils/router";
import type { Theme } from "../../hooks/useTheme";
import { SNAPPY_SPRING } from "../../utils/motion";

interface ConceptHubProps {
  onNavigate: (next: AppRoute) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function ConceptHub({
  onNavigate,
  theme,
  onToggleTheme,
  onOpenResume,
}: ConceptHubProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-30 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ProfileAvatar size="xs" />
            <span className="text-sm font-medium tracking-[-0.01em] text-ink">
              {plainBio.name}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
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

      <main className="max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 space-y-16 sm:space-y-20">
        <section className="max-w-3xl space-y-6">
          <MaskedHeading
            as="h1"
            className="text-[clamp(2.4rem,5.8vw,4.3rem)] leading-[1.03] tracking-[-0.035em] font-medium text-ink"
          >
            Five clean ways to explore my work.
          </MaskedHeading>
          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
            {plainBio.intro} Pick any layout below to try a different direction —
            all written in plain, easy-to-read language.
          </p>
          <div className="flex items-center gap-3 pt-1">
            <LiquidMetalButton
              href="/1"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("/1");
              }}
            >
              <span>Open main portfolio</span>
            </LiquidMetalButton>
            <LiquidMetalButton
              viewMode="icon"
              ariaLabel="Open Dual Mode portfolio (/1)"
              title="Open Concept 1"
              onClick={() => onNavigate("/1")}
            />
          </div>
        </section>

        <section
          aria-label="Choose a portfolio design"
          className="rounded-2xl border border-line bg-surface-elevated overflow-hidden divide-y divide-line"
        >
          {conceptsMeta.map((concept, idx) => (
            <motion.a
              key={concept.id}
              href={concept.id}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(concept.id);
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SNAPPY_SPRING, delay: idx * 0.04 }}
              whileTap={{ scale: 0.995 }}
              className="group block px-5 sm:px-7 py-6 sm:py-7 hover:bg-surface/70 transition-colors"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
                <div className="md:col-span-2 flex items-center gap-2 md:flex-col md:items-start md:gap-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-xs font-medium px-2 py-0.5 rounded-md bg-surface border border-line text-ink">
                      {concept.id}
                    </span>
                    {concept.id === "/1" && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-accent text-accent-ink">
                        Picked
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-ink-muted">{concept.feel}</span>
                </div>

                <div className="md:col-span-8 space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-medium tracking-[-0.02em] text-ink group-hover:opacity-85 transition-opacity">
                    {concept.title}
                  </h2>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {concept.summary}
                  </p>
                  <p className="text-xs text-ink-muted pt-1">
                    {concept.bestFor}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end items-center pt-1">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-ink">
                    <span>Open</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </section>

        <SimpleFooter onOpenResume={onOpenResume} />
      </main>
    </div>
  );
}
