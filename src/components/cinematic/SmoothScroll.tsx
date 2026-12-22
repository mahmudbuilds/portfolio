import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { LenisContext } from "../../hooks/useLenis";

interface SmoothScrollProps {
  children: ReactNode;
  /** Pause smooth scrolling (e.g. while a modal is open). */
  paused?: boolean;
}

/**
 * Inertial smooth scrolling via Lenis. Native scroll position is preserved,
 * so Motion's useScroll and sticky positioning keep working untouched.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export function SmoothScroll({ children, paused = false }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      autoRaf: true,
      anchors: { offset: -24 },
    });
    lenisRef.current = instance;

    return () => {
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;
    if (paused) instance.stop();
    else instance.start();
  }, [paused]);

  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}
