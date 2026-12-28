import { useSyncExternalStore } from "react";

const TALL = "(max-width: 600px) and (min-height: 640px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(TALL);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True on phones held upright, which have height to spare. */
export const useTallScreen = () => useSyncExternalStore(subscribe, () => window.matchMedia(TALL).matches);
