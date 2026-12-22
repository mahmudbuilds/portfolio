import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { plainStackGroups } from "../../data/conceptsData";
import { EDITORIAL_EASE } from "../../utils/motion";
import { DrawRule, RevealWords, ScrollFillText } from "./Kinetic";

export function Stack() {
  const [activeTool, setActiveTool] = useState<string>("TypeScript");

  return (
    <section
      id="stack"
      aria-label="Tools and technologies"
      className="px-5 sm:px-8 lg:px-12 py-24 sm:py-36 scroll-mt-16 border-t border-line"
    >
      <div className="max-w-[1440px] mx-auto space-y-14 sm:space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-6">
            <RevealWords
              text="Tools I build with"
              as="h2"
              className="font-display font-semibold tracking-[-0.035em] leading-[0.95] text-[clamp(2.5rem,6.5vw,5.5rem)] [font-stretch:90%]"
            />
          </div>
          <div className="lg:col-span-6 lg:text-right">
            <ScrollFillText
              text="Every tool here earns its spot in production. Select any row to see how I use it under the hood."
              accents={["production.", "under", "hood."]}
              accentStyle="color"
              as="p"
              className="text-base sm:text-lg leading-relaxed lg:ml-auto max-w-[44ch]"
              offset={["start 0.88", "end 0.6"]}
            />
          </div>
        </div>

        <DrawRule />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {plainStackGroups.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: groupIdx * 0.08, ease: EDITORIAL_EASE }}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-2 pb-5 border-b border-line">
                <span className="font-mono text-xs text-sun tnum block">
                  0{groupIdx + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
                  {group.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {group.subtitle}
                </p>
              </div>

              <ul className="divide-y divide-line/80 flex-1">
                {group.tools.map((tool) => {
                  const isOpen = activeTool === tool.name;
                  return (
                    <li key={tool.name} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        onClick={() => setActiveTool(isOpen ? "" : tool.name)}
                        aria-expanded={isOpen}
                        className="w-full text-left group cursor-pointer space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`font-display text-base sm:text-lg font-medium tracking-[-0.015em] transition-colors ${
                              isOpen ? "text-sun" : "text-ink group-hover:text-sun"
                            }`}
                          >
                            {tool.name}
                          </span>
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className={`shrink-0 transition-colors ${
                              isOpen ? "text-sun" : "text-ink-muted group-hover:text-ink"
                            }`}
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </motion.span>
                        </div>

                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {tool.plainRole}
                        </p>

                        <p className="font-mono text-[11px] text-ink-muted">
                          Used in: {tool.usedIn}
                        </p>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-line/70 text-xs sm:text-sm text-ink leading-relaxed">
                              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-sun block mb-1">
                                Systems note
                              </span>
                              {tool.systemsNote}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
