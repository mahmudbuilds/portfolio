import { useEffect, useRef } from "react";
import { ASTRONAUT } from "../line/astronaut";

/**
 * The lift car is sticky, so it stays level with the reader while the building
 * moves past. Its doors open when it lines up with a floor.
 */
export function Lift({ level, onLevel }: { level: string; onLevel: (level: string) => void }) {
  const carRef = useRef<HTMLDivElement>(null);
  const report = useRef(onLevel);
  report.current = onLevel;

  useEffect(() => {
    const car = carRef.current!;
    const floors = [...document.querySelectorAll<HTMLElement>("[data-level]")];
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = car.getBoundingClientRect();
      const middle = box.top + box.height / 2;
      const here = floors.find((floor) => {
        const rect = floor.getBoundingClientRect();
        return rect.top <= middle && rect.bottom > middle;
      });
      if (!here) return;
      const rect = here.getBoundingClientRect();
      const edge = Math.min(middle - rect.top, rect.bottom - middle);
      car.toggleAttribute("data-open", edge > Math.min(rect.height * 0.22, box.height));
      report.current(here.dataset.level!);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="shaft" aria-hidden="true">
      <div className="car" ref={carRef}>
        <span className="car-level">{level}</span>
        <div className="cabin">
          <svg viewBox={`-10 -10 ${ASTRONAUT.width + 20} ${ASTRONAUT.height + 20}`}>
            <path d={ASTRONAUT.body} fill="#fff" />
            <path d={ASTRONAUT.ink} fill="#1d1a33" />
          </svg>
          <i className="door" />
          <i className="door" />
        </div>
      </div>
    </div>
  );
}
