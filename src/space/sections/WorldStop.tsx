import { useRef, type CSSProperties, type PointerEvent, type RefObject } from "react";
import type { PlainProject } from "../../data/conceptsData";
import type { Flight } from "../scene/flight";
import { worlds } from "../worlds";
import { StillPlanet } from "./StillPlanet";

interface WorldStopProps {
  project: PlainProject;
  index: number;
  flightRef: RefObject<Flight>;
  canSpin: boolean;
  onLand: (index: number) => void;
}

const RADIANS_PER_PIXEL = 0.0055;

export function WorldStop({ project, index, flightRef, canSpin, onLand }: WorldStopProps) {
  const world = worlds[index];
  const drag = useRef<{ x: number; time: number } | null>(null);
  const textRight = world.side === -1;

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (!canSpin || e.button !== 0) return;
    drag.current = { x: e.clientX, time: e.timeStamp };
    flightRef.current.dragVelocity[index] = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    const angle = (e.clientX - drag.current.x) * RADIANS_PER_PIXEL;
    const seconds = Math.max((e.timeStamp - drag.current.time) / 1000, 0.008);
    const flight = flightRef.current;
    flight.dragSpin[index] += angle;
    flight.dragVelocity[index] = Math.max(-4, Math.min(4, angle / seconds));
    drag.current = { x: e.clientX, time: e.timeStamp };
    flight.invalidate?.();
  };

  const onPointerEnd = () => {
    drag.current = null;
  };

  return (
    <section
      id={project.id}
      data-stop={project.id}
      aria-labelledby={`${project.id}-title`}
      className="relative h-[165svh]"
      style={{ "--accent": world.accent } as CSSProperties}
    >
      <div className="sticky top-0 h-svh">
        {/* Drag surface over the planet. Vertical swipes still scroll. */}
        <div
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className={`absolute inset-x-0 top-0 h-[48%] touch-pan-y select-none lg:h-full lg:w-1/2 ${
            canSpin ? "cursor-grab active:cursor-grabbing" : ""
          } ${textRight ? "lg:left-0 lg:right-auto" : "lg:left-auto lg:right-0"}`}
        />

        <StillPlanet
          index={index}
          className={`pointer-events-none absolute left-1/2 top-[9svh] w-[min(68vw,34svh)] -translate-x-1/2 transition-opacity duration-1000 lg:top-1/2 lg:w-[min(38vw,72svh)] lg:-translate-y-1/2 ${
            textRight ? "lg:left-[27%]" : "lg:left-[73%]"
          } ${canSpin ? "opacity-0" : "opacity-100"}`}
        />

        <div
          aria-hidden="true"
          className={`stop-scrim pointer-events-none absolute inset-0 ${textRight ? "lg:[--scrim:270deg]" : "lg:[--scrim:90deg]"}`}
        />

        <div className="stop-content pointer-events-none relative mx-auto flex h-full max-w-[1500px] items-end px-5 pb-20 sm:px-10 lg:items-center lg:pb-0">
          <div className={`pointer-events-auto w-full lg:w-[45%] ${textRight ? "lg:ml-auto lg:pl-6" : ""}`}>
            <p className="text-shade text-sm font-semibold text-(--accent) sm:text-base">{world.kind}</p>
            <h2
              id={`${project.id}-title`}
              className="display arrival text-shade mt-2 text-[clamp(2rem,9.6vw,3.2rem)] sm:mt-4 lg:text-[clamp(2.6rem,4.5vw,5.2rem)]"
            >
              {project.title}
            </h2>
            <p className="text-shade mt-4 max-w-[46ch] text-base leading-relaxed sm:mt-6 sm:text-lg">
              {project.summary}
            </p>
            <p className="text-shade mt-3 max-w-[50ch] text-sm leading-relaxed text-dust sm:mt-4 sm:text-base">
              {world.reason}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8">
              <button type="button" className="button button-solid" onClick={() => onLand(index)}>
                Land here
              </button>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="button button-line">
                  Live site
                </a>
              )}
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="button button-line">
                Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
