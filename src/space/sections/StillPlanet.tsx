import type { CSSProperties } from "react";
import { worlds } from "../worlds";

/** Plain CSS planet that stands in until the 3D one is ready, or for good if it can't run. */
export function StillPlanet({ index, className = "" }: { index: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`still-planet ${className}`}
      style={{ "--accent": worlds[index].accent } as CSSProperties}
    />
  );
}
