import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { skillCategoriesData, projectsData } from "../data/portfolioData";
import { EditorialRule } from "./MotionPrimitives";
import { SNAPPY_SPRING, EDITORIAL_EASE } from "../utils/motion";

/**
 * Maps each core stack label to the exact shipped projects in portfolioData that use it.
 */
const SKILL_PROJECT_MATCHERS: Record<string, string[]> = {
  TypeScript: ["rumi", "resonance", "inventry", "resumind", "vesper"],
  "React 19": ["rumi", "vesper", "resonance", "inventry", "resumind"],
  "Next.js": ["rumi", "resonance", "inventry"],
  "Tailwind CSS": ["rumi", "resumind", "vesper"],
  Python: ["inventry"],
  "Django REST": ["inventry"],
  PostgreSQL: ["inventry"],
  Convex: ["rumi", "resonance"],
  "Node.js": ["rumi", "resonance", "inventry", "resumind", "vesper"],
  "Auth & RBAC": ["rumi", "resonance", "inventry"],
  "Manifest V3": ["flow-batch-automator"],
  Vercel: ["rumi", "resonance", "resumind", "vesper"],
};

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>("TypeScript");

  const matchedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const ids = SKILL_PROJECT_MATCHERS[selectedSkill] ?? [];
    return projectsData.filter((p) => ids.includes(p.id));
  }, [selectedSkill]);

  return (
    <section id="stack" className="space-y-10 scroll-mt-24">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.025em] font-normal text-ink text-balance">
            Core Stack
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-muted max-w-[44ch] sm:text-right">
            The production languages, frameworks, and data tools I reach for
            daily. Select any tool to see where it ships.
          </p>
        </div>
        <EditorialRule className="bg-line-strong/70" />
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
        {skillCategoriesData.map((category) => (
          <div key={category.name} className="space-y-3.5">
            <dt className="text-xs font-mono uppercase tracking-[0.08em] text-ink-muted">
              {category.name}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {category.skills.map((skill) => {
                const isSelected = selectedSkill === skill.name;
                return (
                  <motion.button
                    key={skill.name}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={SNAPPY_SPRING}
                    aria-pressed={isSelected}
                    onClick={() =>
                      setSelectedSkill((prev) =>
                        prev === skill.name ? null : skill.name
                      )
                    }
                    className={`relative inline-flex items-center px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                      isSelected
                        ? "text-accent-ink border-transparent"
                        : "bg-surface hover:bg-surface-hover border-line hover:border-line-strong text-ink"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="selected-skill-bg"
                        transition={SNAPPY_SPRING}
                        className="absolute inset-0 rounded-lg bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{skill.name}</span>
                  </motion.button>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>

      {/* Interactive Proof Strip Linking Skills to Shipped Work */}
      <AnimatePresence mode="wait">
        {selectedSkill && matchedProjects.length > 0 && (
          <motion.div
            key={selectedSkill}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="rounded-xl bg-surface border border-line px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-[13px] font-mono text-ink-muted">
              <span
                className="w-2 h-2 rounded-full bg-accent shrink-0"
                aria-hidden="true"
              />
              <span>
                <span className="text-ink font-medium">{selectedSkill}</span> in
                production:
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {matchedProjects.map((project) => (
                <a
                  key={project.id}
                  href={`#project-${project.id}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-paper border border-line hover:border-accent text-xs sm:text-[13px] font-medium text-ink hover:text-accent transition-colors"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-3 h-3 text-ink-muted" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
