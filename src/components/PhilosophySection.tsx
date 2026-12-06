import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EditorialRule } from "./MotionPrimitives";
import { EDITORIAL_EASE } from "../utils/motion";

const PRINCIPLES = [
  {
    title: "Enforce invariants at the database layer",
    description:
      "Application checks alone race under concurrent load. Critical business rules belong inside atomic transactions and schema constraints.",
    example:
      "Inventry serializes conflicting warehouse checkouts inside PostgreSQL transactions so stock counts can never go negative.",
    projectHref: "#project-inventry",
    projectLabel: "Inventry",
  },
  {
    title: "Design for upstream failure, not the happy path",
    description:
      "Third-party APIs hit quotas and rate limits in production. Failover and usage metering belong in the server layer from day one.",
    example:
      "Resonance detects upstream TTS quota errors, rotates to a healthy key, and re-clones custom voices from cached audio buffers.",
    projectHref: "#project-resonance",
    projectLabel: "Resonance",
  },
  {
    title: "Keep state where it belongs",
    description:
      "Not every workflow needs a server round-trip. Picking the right execution boundary cuts latency, cost, and privacy exposure.",
    example:
      "ResuMind parses resumes entirely in-browser with zero PII storage; Flow Batch Automator isolates its UI in a closed Shadow DOM.",
    projectHref: "#project-resumind",
    projectLabel: "ResuMind & Flow",
  },
] as const;

export function PhilosophySection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="approach"
      className="bg-stage text-stage-ink border-y border-stage-line scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-28 space-y-12">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.025em] font-normal text-stage-ink text-balance">
              Engineering Approach
            </h2>
            <p className="text-sm sm:text-[15px] text-stage-muted max-w-[44ch] sm:text-right">
              The trade-offs I prioritize when designing systems, grounded in
              shipped work.
            </p>
          </div>
          <EditorialRule className="bg-stage-line" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {PRINCIPLES.map((principle, idx) => {
            const isHovered = hoveredIndex === idx;
            const isDimmed = hoveredIndex !== null && !isHovered;

            return (
              <motion.article
                key={principle.title}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                animate={{
                  opacity: isDimmed ? 0.62 : 1,
                  y: isHovered ? -4 : 0,
                }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="flex flex-col justify-between rounded-2xl bg-stage-surface border border-stage-line hover:border-stage-accent/60 p-6 sm:p-7 space-y-6 transition-colors"
              >
                <div className="space-y-4">
                  <motion.div
                    aria-hidden="true"
                    className="h-[2px] w-10 bg-stage-accent origin-left"
                    animate={{ scaleX: isHovered ? 1.8 : 1 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  />
                  <h3 className="font-serif text-2xl leading-[1.18] tracking-[-0.02em] font-normal text-stage-ink text-balance">
                    {principle.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-stage-secondary leading-relaxed">
                    {principle.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-stage-line space-y-3">
                  <p className="text-[13px] text-stage-muted leading-relaxed">
                    {principle.example}
                  </p>
                  <a
                    href={principle.projectHref}
                    className="inline-flex items-center gap-1 font-mono text-xs text-stage-accent hover:text-stage-ink transition-colors py-1"
                  >
                    <span>See {principle.projectLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
