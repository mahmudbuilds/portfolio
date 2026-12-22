import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { plainPrinciples } from "../../data/conceptsData";
import { ScrollFillText } from "./Kinetic";

type Principle = (typeof plainPrinciples)[number];

/**
 * Full-bleed danfo-yellow chapter. Scroll-driven text turns active in solid
 * ink as you scroll past, and each engineering principle highlights as it
 * crosses the middle of the viewport.
 */
export function Principles() {
  return (
    <section
      id="principles"
      aria-label="Engineering principles"
      className="relative bg-sun text-sun-ink px-5 sm:px-8 lg:px-12 py-24 sm:py-36 scroll-mt-16 overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-24">
        <div className="max-w-5xl">
          <ScrollFillText
            text="Good software feels effortless on the surface because the hard rules are enforced underneath."
            accents={["effortless", "hard", "enforced"]}
            accentStyle="marker"
            as="h2"
            tone="sun"
            className="font-display font-semibold tracking-[-0.035em] leading-[1.02] text-[clamp(2.2rem,5.4vw,5rem)] [font-stretch:90%]"
            offset={["start 0.85", "end 0.5"]}
          />
        </div>

        <div className="divide-y divide-sun-ink/20 border-y border-sun-ink/20">
          {plainPrinciples.map((item, idx) => (
            <ScrollActivePrinciple key={item.title} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollActivePrinciple({
  item,
  index,
}: {
  item: Principle;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "center 0.5"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.28, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative py-10 sm:py-14">
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { scaleX: barScale }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-sun-ink"
      />

      <motion.div
        style={reduce ? undefined : { opacity, x }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start will-change-transform"
      >
        <div className="lg:col-span-5 space-y-2">
          <span className="font-mono text-xs text-sun-ink/70 tnum block">
            0{index + 1}
          </span>
          <h3 className="font-display font-semibold tracking-[-0.025em] leading-[1.08] text-2xl sm:text-3xl lg:text-[2.15rem] text-sun-ink">
            {item.title}
          </h3>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <p className="text-base sm:text-lg font-medium leading-relaxed text-sun-ink">
            {item.productView}
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-sun-ink/80">
            {item.systemsView}
          </p>
        </div>

        <div className="lg:col-span-2 lg:text-right pt-1">
          <a
            href={item.proofUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sun-ink text-sun text-xs sm:text-sm font-medium transition-transform duration-300 hover:scale-[1.04]"
          >
            <span>{item.proof}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
