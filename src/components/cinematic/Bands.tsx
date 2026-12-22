import { Asterisk } from "lucide-react";
import { plainProjects, plainStory } from "../../data/conceptsData";
import { ScrollFillText, VelocityMarquee } from "./Kinetic";
import { ProfileAvatar } from "../shared/ProfileAvatar";

const STACK_WORDS = [
  "TypeScript",
  "React 19",
  "Next.js",
  "Convex",
  "Django REST",
  "PostgreSQL",
  "Chrome Extensions",
  "Tailwind CSS",
];

/** Two crossing bands, one danfo yellow, drifting opposite ways and reacting to scroll speed. */
export function CrossingBands() {
  return (
    <section aria-label="Projects and tools" className="relative h-[220px] sm:h-[300px] overflow-hidden my-8 sm:my-16">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] border-y border-line bg-surface py-3 sm:py-4">
        <VelocityMarquee baseVelocity={1.6}>
          {STACK_WORDS.map((word) => (
            <span
              key={word}
              className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 font-display text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-ink-muted"
            >
              {word}
              <span className="w-2 h-2 rounded-full bg-line-strong" aria-hidden="true" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[3deg] bg-sun text-sun-ink py-3 sm:py-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]">
        <VelocityMarquee baseVelocity={-2.2}>
          {plainProjects.map((project) => (
            <span
              key={project.id}
              className="flex items-center gap-6 sm:gap-10 pr-6 sm:pr-10 font-display text-4xl sm:text-6xl font-semibold tracking-[-0.035em] [font-stretch:88%]"
            >
              {project.title}
              <Asterisk className="w-8 h-8 sm:w-12 sm:h-12" strokeWidth={2.5} aria-hidden="true" />
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

/** The thesis, filled word by word as it scrolls through the viewport. */
export function Manifesto() {
  return (
    <section aria-label="What I care about" className="px-5 sm:px-8 lg:px-12 py-24 sm:py-40">
      <div className="max-w-[1440px] mx-auto">
        <ScrollFillText
          text={plainStory.paragraphs[1].split(". Most")[0] + "."}
          accents={["screen", "rules", "lost,", "confusing"]}
          accentStyle="marker"
          className="font-display font-medium text-[clamp(2rem,4.9vw,4.6rem)] leading-[1.06] tracking-[-0.03em] max-w-[24ch]"
          offset={["start 0.8", "end 0.55"]}
        />
        <div className="mt-12 sm:mt-16 flex items-center gap-3 text-sm text-ink-muted">
          <ProfileAvatar size="xs" />
          <span>How I approach every project</span>
        </div>
      </div>
    </section>
  );
}
