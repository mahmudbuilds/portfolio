import { useEffect, useRef, type CSSProperties } from "react";
import { plainProjects } from "../../data/conceptsData";
import { worlds } from "../worlds";

interface LandingProps {
  index: number;
  onClose: () => void;
}

/** Project details, read from the surface of the planet. */
export function Landing({ index, onClose }: LandingProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const project = plainProjects[index];
  const world = worlds[index];

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="landing-title"
      data-lenis-prevent
      onClose={onClose}
      className="landing"
      style={{ "--accent": world.accent } as CSSProperties}
    >
      <button
        type="button"
        onClick={() => ref.current?.close()}
        className="button button-solid fixed right-5 top-4 z-10 sm:right-10 sm:top-6"
      >
        Take off
      </button>

      <div className="landing-body mx-auto max-w-[1180px] px-3 pb-10 pt-[46svh] sm:px-10 sm:pt-[52svh]">
        <h2 id="landing-title" className="display text-shade px-2 text-[clamp(2.2rem,8vw,6.5rem)] sm:px-0">
          {project.title}
        </h2>

        <div className="mt-6 rounded-3xl bg-hull/92 p-5 sm:mt-8 sm:p-10">
          <div className={`grid gap-8 ${project.screenshot ? "lg:grid-cols-2 lg:gap-12" : ""}`}>
            {project.screenshot && (
              <img
                src={project.screenshot}
                alt={project.screenshotAlt ?? `${project.title} interface`}
                className="aspect-[16/10] w-full rounded-xl object-cover object-top"
              />
            )}
            <div className="space-y-4 text-base leading-relaxed sm:text-lg">
              <p>{project.problem}</p>
              <p className="text-dust">{project.whatIBuilt}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-solid">
                    Open {project.title}
                  </a>
                )}
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-line">
                  Read the code
                </a>
              </div>
            </div>
          </div>

          <h3 className="mt-12 text-xl font-semibold sm:text-2xl">How it works</h3>
          <ol className="mt-5 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
            {project.nodes.map((node, i) => (
              <li key={node.id} className="border-t border-line pt-4">
                <p className="font-semibold">
                  <span className="text-(--accent)">{i + 1}.</span> {node.title}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-dust">{node.shortNote}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid gap-8 border-t border-line pt-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="text-xl font-semibold sm:text-2xl">The tradeoff</h3>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-dust">{project.tradeoff}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold sm:text-2xl">Built with</h3>
              <p className="mt-3 leading-relaxed text-dust">
                {project.tools.join(", ")}. {project.dateLabel}, {project.releaseTag}.
              </p>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
}
