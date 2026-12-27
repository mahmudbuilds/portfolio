import { ArrowUpRight } from "lucide-react";
import { plainPrinciples } from "../../data/conceptsData";
import { FailoverDemo, LastItemDemo, LocalFileDemo } from "./RuleDemos";

/** One demo per principle, in the same order as plainPrinciples. */
const DEMOS = [LastItemDemo, FailoverDemo, LocalFileDemo];

export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="bg-sun text-sun-ink scroll-mt-16 pt-16 sm:pt-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <h2 id="principles-title" className="font-display leading-[1] text-[clamp(2.5rem,7.6vw,7.25rem)]">
          How I work
        </h2>
        <p className="mt-6 text-lg sm:text-xl leading-snug font-medium max-w-[46ch]">
          Three rules I keep, each acted out by a small simulation of a project that follows it.
        </p>
      </div>

      <div className="mt-12 sm:mt-16">
        {plainPrinciples.map((item, index) => {
          const Demo = DEMOS[index];
          return (
            <div key={item.title} className="border-t-[10px] border-sun-ink">
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                <div>
                  <h3 className="text-[clamp(1.75rem,3.2vw,2.9rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-lg leading-relaxed max-w-[50ch]">
                    {item.productView} {item.systemsView}
                  </p>
                  <a
                    href={item.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 min-h-11 font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    See it in {item.proof}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
                {Demo && <Demo />}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
