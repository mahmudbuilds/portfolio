import type { RefObject } from "react";
import { plainBio, plainProjects } from "../../data/conceptsData";
import type { Flight } from "../scene/flight";
import type { SceneStatus } from "../SpacePortfolio";
import { worlds } from "../worlds";
import { StillPlanet } from "./StillPlanet";

interface HeroProps {
  flightRef: RefObject<Flight>;
  scene: SceneStatus;
}

export function Hero({ flightRef, scene }: HeroProps) {
  const showLabels = scene === "ready";

  return (
    <section id="top" data-stop="top" aria-label="Introduction" className="relative h-[130svh]">
      {/* The render loop moves these to follow their planets. */}
      <div
        className={`pointer-events-none fixed inset-0 overflow-hidden transition-opacity delay-700 duration-1000 ${
          showLabels ? "opacity-100" : "opacity-0"
        }`}
      >
        {plainProjects.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => {
              flightRef.current.labels[i] = el;
            }}
            className="absolute left-0 top-0"
            style={{ visibility: "hidden" }}
          >
            <a
              href={`#${project.id}`}
              className="group pointer-events-auto absolute flex -translate-x-1/2 flex-col items-center"
              style={{ top: "calc(var(--reach, 20px) * -1)", minWidth: "calc(var(--reach, 20px) * 2)" }}
            >
              <span aria-hidden="true" style={{ height: "calc(var(--reach, 20px) * 2)" }} />
              <span
                className="text-shade whitespace-nowrap px-2 py-1.5 text-[13px] font-semibold transition-colors group-hover:text-white sm:text-sm"
                style={{ color: worlds[i].accent }}
              >
                {project.title}
              </span>
            </a>
          </div>
        ))}
      </div>

      {!showLabels && (
        <div className="absolute inset-x-5 top-[11svh] sm:inset-x-10 sm:top-[15svh]">
          <div className="mx-auto grid max-w-[1100px] grid-cols-3 gap-x-4 gap-y-5 sm:grid-cols-6 sm:gap-8">
            {plainProjects.map((project, i) => (
              <a key={project.id} href={`#${project.id}`} className="flex flex-col items-center gap-3 text-center">
                <StillPlanet index={i} className="w-14 sm:w-[min(100%,6rem)]" />
                <span className="text-[13px] font-semibold leading-tight sm:text-sm" style={{ color: worlds[i].accent }}>
                  {project.title}
                </span>
              </a>
            ))}
          </div>
          <p role="status" className="mt-6 text-center text-sm text-dust">
            {scene === "loading"
              ? "Loading the 3D planets. You can start reading while they arrive."
              : "The 3D view could not load, so these are the simple planets. Reload the page to try again."}
          </p>
        </div>
      )}

      <div className="stop-content pointer-events-none sticky top-0 flex h-svh items-end px-5 pb-24 sm:px-10 sm:pb-28">
        <div className="mx-auto w-full max-w-[1500px]">
          <h1 className="display text-shade text-[12.4vw] sm:text-[min(8vw,8.5rem)]">
            Mahmud <br className="sm:hidden" />
            Tella
          </h1>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <p className="text-shade max-w-[44ch] text-lg leading-snug sm:text-2xl">
              {plainBio.headline} These are six of them, and each one got its own planet.
            </p>
            <div className="pointer-events-auto flex flex-wrap gap-3">
              <a href="#rumi" className="button button-solid">
                Fly to the first one
              </a>
              <a href="#contact" className="button button-line">
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
