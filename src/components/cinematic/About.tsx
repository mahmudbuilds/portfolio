import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { plainBio, plainNow, plainStory } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProfileAvatar } from "../shared/ProfileAvatar";
import { DrawRule, RevealWords, ScrollFillText } from "./Kinetic";

type Chapter = (typeof plainStory.chapters)[number];

export function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const time = useLagosTime();

  const { scrollYProgress: lineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.78", "end 0.55"],
  });
  const smoothLine = useSpring(lineProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="about"
      aria-label="About Mahmud Tella"
      className="px-5 sm:px-8 lg:px-12 py-24 sm:py-36 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto space-y-14 sm:space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5">
            <RevealWords
              text="About me"
              as="h2"
              className="font-display font-semibold tracking-[-0.035em] leading-[0.95] text-[clamp(2.5rem,6.5vw,5.5rem)] [font-stretch:90%]"
            />
          </div>
          <div className="lg:col-span-7">
            <ScrollFillText
              text={plainStory.lead}
              accents={["2023", "everyday", "simple,", "reliable"]}
              accentStyle="color"
              as="p"
              className="font-display font-medium text-[clamp(1.5rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.025em]"
              offset={["start 0.85", "end 0.55"]}
            />
          </div>
        </div>

        <DrawRule />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Narrative + scroll-activated timeline */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-5 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-[60ch]">
              {plainStory.paragraphs.map((paragraph, i) => (
                <motion.p
                  key={paragraph}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, delay: i * 0.08, ease: EDITORIAL_EASE }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Timeline with yellow progress spine and scroll-activated chapters */}
            <div ref={timelineRef} className="relative pl-7 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute left-[7px] top-2 bottom-2 w-px bg-line"
              />
              <motion.div
                aria-hidden="true"
                style={reduce ? undefined : { scaleY: smoothLine }}
                className="absolute left-[7px] top-2 bottom-2 w-[2px] -ml-[0.5px] origin-top bg-sun"
              />

              <ol className="space-y-10 sm:space-y-12">
                {plainStory.chapters.map((chapter) => (
                  <TimelineChapter key={chapter.period} chapter={chapter} />
                ))}
              </ol>
            </div>
          </div>

          {/* Sticky profile ledger */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center gap-4 pb-6 border-b border-line">
                <ProfileAvatar size="lg" />
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                    {plainBio.name}
                  </p>
                  <p className="font-mono text-xs text-sun">{plainBio.handle}</p>
                  <p className="font-mono text-xs text-ink-muted tnum">
                    Lagos · {time ?? "--:--"} WAT
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-line text-sm">
                {plainNow.map((item) => (
                  <div
                    key={item.label}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4 group"
                  >
                    <dt className="text-ink-muted transition-colors group-hover:text-ink-secondary shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-ink font-medium text-right tnum">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function TimelineChapter({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.84", "center 0.52"],
  });

  const activeOpacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const dotScale = useTransform(scrollYProgress, [0, 0.7, 1], [0.65, 1.15, 1]);
  const periodColor = useTransform(scrollYProgress, [0, 1], ["#9a978e", "#ffc21a"]);
  const titleColor = useTransform(scrollYProgress, [0, 1], ["#6f6d66", "#f2f0ea"]);

  return (
    <li ref={ref} className="relative space-y-2">
      <motion.span
        aria-hidden="true"
        style={reduce ? undefined : { scale: dotScale, opacity: activeOpacity }}
        className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-sun border-[3px] border-paper"
      />
      <motion.span
        style={reduce ? undefined : { color: periodColor }}
        className="font-mono text-xs uppercase tracking-[0.06em] tnum block text-sun"
      >
        {chapter.period}
      </motion.span>
      <motion.h3
        style={reduce ? undefined : { color: titleColor }}
        className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink"
      >
        {chapter.title}
      </motion.h3>
      <motion.p
        style={reduce ? undefined : { opacity: activeOpacity }}
        className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-[50ch]"
      >
        {chapter.detail}
      </motion.p>
    </li>
  );
}
