import { createContext, useContext, type RefObject } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<RefObject<Lenis | null> | null>(null);

/** Returns a ref to the active Lenis instance, or null when smooth scroll is off. */
export function useLenis() {
  return useContext(LenisContext);
}
