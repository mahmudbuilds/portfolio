import { ProfileAvatar } from "../shared/ProfileAvatar";
import { afterimageBio, proofTools, storyTimeline } from "../../data/afterimageData";

/**
 * Piece 7 (Role): offsets the maker's decisions, timeline, and proof-backed tools under a long heading.
 */
export function RoleAndTools() {
  return (
    <section id="about" className="piece-7 scroll-mt-10" aria-labelledby="about-heading">
      <h2 id="about-heading" className="heading">
        Building reliable apps since 2023.
      </h2>

      <div className="other space-y-6">
        <div className="flex flex-wrap items-center gap-4">
          <ProfileAvatar size="lg" square className="border-line" />
          <div className="min-w-0 space-y-0.5 text-sm break-words">
            <p className="font-semibold text-ink text-base">{afterimageBio.name}</p>
            <p className="text-ink-muted">{afterimageBio.handle}</p>
            <p className="text-ink-muted">{afterimageBio.location}</p>
          </div>
        </div>

        <ol className="space-y-4 border-l border-line pl-4">
          {storyTimeline.map((item) => (
            <li key={item.period} className="space-y-0.5">
              <p className="text-sm font-medium text-ink tabular-nums">
                {item.period} · {item.title}
              </p>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="context space-y-8">
        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
          I have published {afterimageBio.repoCount}. Most of my work sits right
          where interface craft meets quiet reliability: keeping stock accurate
          when two orders collide, switching voice APIs smoothly under limits,
          verifying bill payments before clearing them, and keeping private
          files on the user's own computer.
        </p>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-ink">
            Tools paired with where I used them
          </h3>
          <dl className="divide-y divide-line border-t border-b border-line">
            {proofTools.map((tool) => (
              <div
                key={tool.name}
                className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
              >
                <dt className="sm:col-span-4 text-sm font-semibold text-ink">
                  {tool.name}
                </dt>
                <dd className="sm:col-span-5 text-sm text-ink-secondary">
                  {tool.role}
                </dd>
                <dd className="sm:col-span-3 text-sm text-ink-muted sm:text-right">
                  {tool.usedIn}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
