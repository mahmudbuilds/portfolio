import { ArrowUpRight } from "lucide-react";
import { plainPrinciples } from "../../data/conceptsData";

export function SpacePrinciples() {
  return (
    <section
      id="principles"
      aria-label="Engineering principles"
      className="relative bg-white text-black px-5 sm:px-8 lg:px-12 py-24 sm:py-36 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-20">
        <div className="space-y-4 max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-black/55">
            SECTOR 03 / FLIGHT RULES
          </p>
          <h2 className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,5.2vw,4.7rem)]">
            Software feels simple on the surface because the database and server enforce the hard rules.
          </h2>
        </div>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {plainPrinciples.map((item, idx) => (
            <div
              key={item.title}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-black/50 tnum">
                  RULE 0{idx + 1}
                </span>
                <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.025em] leading-tight">
                  {item.title}
                </h3>
              </div>

              <div className="lg:col-span-5 space-y-4 text-sm sm:text-base leading-relaxed">
                <p className="text-black/90">{item.productView}</p>
                <p className="text-black/65">{item.systemsView}</p>
              </div>

              <div className="lg:col-span-2 lg:text-right">
                <a
                  href={item.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] border border-black/25 px-3 py-1.5 rounded-lg hover:bg-black hover:text-white transition-colors"
                >
                  <span>{item.proof}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
