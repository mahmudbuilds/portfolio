import { plainBio, plainNow, plainStory } from "../../data/conceptsData";
import { ProfileAvatar } from "../../components/shared/ProfileAvatar";

export function SpaceAbout() {
  return (
    <section
      id="about"
      aria-label="About"
      className="relative px-5 sm:px-8 lg:px-12 py-24 sm:py-32 scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto space-y-14">
        <div className="border-b border-white/15 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              SECTOR 04 / CREW LOG
            </p>
            <h2 className="font-display font-semibold text-white tracking-[-0.035em] leading-[0.95] text-[clamp(2.4rem,6vw,5rem)]">
              {plainStory.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3.5 space-card rounded-xl px-4 py-3 self-start sm:self-auto">
            <ProfileAvatar size="md" className="border-white/30 grayscale contrast-125" />
            <div>
              <p className="text-sm font-medium text-white">{plainBio.name}</p>
              <p className="font-mono text-[11px] text-white/60">{plainBio.handle}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative + timeline */}
          <div className="lg:col-span-7 space-y-8">
            <p className="font-display text-2xl sm:text-3xl text-white leading-snug tracking-[-0.02em]">
              {plainStory.lead}
            </p>

            <div className="space-y-5 text-sm sm:text-base text-white/75 leading-relaxed">
              {plainStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-4 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                Flight log
              </p>
              <ol className="divide-y divide-white/12 border-y border-white/12">
                {plainStory.chapters.map((chapter) => (
                  <li
                    key={chapter.period}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <span className="sm:col-span-3 font-mono text-xs uppercase tracking-[0.1em] text-white/55 tnum">
                      {chapter.period}
                    </span>
                    <div className="sm:col-span-9 space-y-1">
                      <h3 className="text-base font-medium text-white">{chapter.title}</h3>
                      <p className="text-sm text-white/70 leading-relaxed">{chapter.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right telemetry panel */}
          <div className="lg:col-span-5">
            <div className="space-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-white/12 pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-white/55">
                <span>Current status</span>
                <span>TELEMETRY</span>
              </div>

              <dl className="divide-y divide-white/10">
                {plainNow.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <dt className="font-mono text-xs uppercase tracking-[0.1em] text-white/50">
                      {row.label}
                    </dt>
                    <dd className="text-sm text-white font-medium sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
