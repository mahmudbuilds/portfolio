import { useEffect, useState, type RefObject } from "react";
import type { Flight } from "./scene/flight";
import { stops } from "./worlds";

/**
 * Turns scroll position into a position on the flight path. A section holds its
 * stop while it is pinned or being read, and the flight to the next one takes
 * exactly one screen of scrolling.
 */
export function useFlightPath(flightRef: RefObject<Flight>, rootRef: RefObject<HTMLElement | null>): number {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const sections = stops.map((s) => root.querySelector<HTMLElement>(`[data-stop="${s.id}"]`));

    const update = () => {
      const vh = window.innerHeight;
      let progress = 0;
      sections.forEach((el, i) => {
        if (!el || i === 0) return;
        const top = el.getBoundingClientRect().top;
        if (top < vh) progress = i - Math.max(0, top / vh);
      });
      flightRef.current.progress = progress;
      root.style.setProperty("--progress", progress.toFixed(4));
      sections.forEach((el, i) => {
        const near = Math.max(0, 1 - Math.abs(progress - i) * 1.6);
        el?.style.setProperty("--near", near.toFixed(3));
      });
      setActive(Math.round(progress));
      flightRef.current.invalidate?.();
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(root);

    // The page renders on the client, so the browser's own jump to a hash comes too early.
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }

    return () => {
      window.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [flightRef, rootRef]);

  return active;
}
