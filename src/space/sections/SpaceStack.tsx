import { plainStackGroups } from "../../data/conceptsData";

export function SpaceStack() {
  return (
    <section
      id="stack"
      aria-label="Tools and stack"
      className="relative px-5 sm:px-8 lg:px-12 py-24 sm:py-32 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto space-y-12">
        <div className="border-b border-white/15 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              SECTOR 05 / SYSTEMS & STACK
            </p>
            <h2 className="font-display font-semibold text-white tracking-[-0.035em] leading-[0.95] text-[clamp(2.4rem,6vw,5rem)]">
              Instruments on board
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/65 max-w-[40ch] lg:text-right">
            The languages, frameworks, and backend tools behind every shipped project.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plainStackGroups.map((group, groupIdx) => (
            <div key={group.title} className="space-card rounded-2xl p-6 sm:p-7 flex flex-col gap-6">
              <div className="space-y-1.5 border-b border-white/12 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45 tnum">
                  ARRAY 0{groupIdx + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold text-white tracking-[-0.02em]">
                  {group.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed">{group.subtitle}</p>
              </div>

              <ul className="divide-y divide-white/10">
                {group.tools.map((tool) => (
                  <li key={tool.name} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-medium text-white">{tool.name}</span>
                      <span className="font-mono text-[10px] text-white/45 text-right">
                        {tool.usedIn}
                      </span>
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed">{tool.plainRole}</p>
                    <p className="text-[11px] text-white/50 leading-relaxed">{tool.systemsNote}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
