import { stops } from "../worlds";

/** Map of the whole trip. The ring is the ship; every dot is a link. */
export function FlightPath({ active }: { active: number }) {
  return (
    <nav
      aria-label="Flight path"
      className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-void via-void/80 to-transparent px-8 pb-7 pt-10 sm:px-16"
    >
      <div className="path-rail mx-auto max-w-[900px]">
        <div aria-hidden="true" className="path-flown" />
        <ol>
          {stops.map((stop, i) => (
            <li key={stop.id} className="absolute top-0" style={{ left: `${(i / (stops.length - 1)) * 100}%` }}>
              <a
                href={`#${stop.id}`}
                aria-label={stop.label}
                aria-current={active === i ? "location" : undefined}
                className="group absolute flex h-11 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:w-11"
              >
                <span
                  aria-hidden="true"
                  className="block size-2.5 rounded-full transition-transform duration-200 group-hover:scale-150"
                  style={{ backgroundColor: stop.color }}
                />
                <span
                  aria-hidden="true"
                  className={`text-shade pointer-events-none absolute bottom-10 whitespace-nowrap text-[13px] font-semibold transition-opacity duration-200 group-hover:opacity-100 ${
                    active === i ? "opacity-100 [ol:hover_&]:opacity-0 [ol:hover_.group:hover_&]:opacity-100" : "opacity-0"
                  } ${i === 0 ? "left-0" : i === stops.length - 1 ? "right-0" : ""}`}
                >
                  {stop.label}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="path-ship" />
      </div>
    </nav>
  );
}
