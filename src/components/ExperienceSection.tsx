import { motion } from "motion/react";
import { experienceMilestonesData } from "../data/portfolioData";
import { EditorialRule } from "./MotionPrimitives";
import { EDITORIAL_EASE } from "../utils/motion";

export function ExperienceSection() {
  return (
    <section id="experience" className="space-y-10 scroll-mt-24">
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] leading-[1.05] tracking-[-0.025em] font-normal text-ink text-balance">
            Experience
          </h2>
          <p className="text-sm sm:text-[15px] text-ink-muted max-w-[44ch] sm:text-right">
            End-to-end engineering ownership across schema design, API
            resilience, and interface craft.
          </p>
        </div>
        <EditorialRule className="bg-line-strong/70" />
      </div>

      <div className="divide-y divide-line border-b border-line">
        {experienceMilestonesData.map((milestone) => (
          <div
            key={milestone.year}
            className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-[14rem_1fr] lg:grid-cols-[16rem_1fr] gap-5 md:gap-10 lg:gap-12"
          >
            {/* Left Column: Period & Context */}
            <div className="space-y-1.5 md:pt-1.5">
              <p className="font-mono text-xs sm:text-[13px] tabular-nums text-accent font-medium">
                {milestone.year}
              </p>
              <p className="text-sm font-medium text-ink-secondary">
                {milestone.company}
              </p>
            </div>

            {/* Right Column: Role, Summary & Deliverables */}
            <div className="space-y-5 max-w-[60ch]">
              <h3 className="font-serif text-2xl sm:text-3xl tracking-[-0.02em] font-normal text-ink text-balance">
                {milestone.role}
              </h3>

              <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                {milestone.description}
              </p>

              <ul className="space-y-3.5 pt-2 relative pl-5">
                <motion.span
                  aria-hidden="true"
                  className="absolute left-0 top-3 bottom-2 w-px bg-line-strong origin-top"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                />
                {milestone.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="group relative text-sm sm:text-[15px] text-ink-secondary leading-relaxed transition-colors hover:text-ink"
                  >
                    <span
                      className="absolute -left-[22px] top-[0.65em] w-1.5 h-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
