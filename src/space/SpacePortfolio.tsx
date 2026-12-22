import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { SmoothScroll } from "../components/cinematic/SmoothScroll";
import { createInitialSceneState } from "./scene/spaceState";
import { SpaceHeader } from "./sections/SpaceHeader";
import { SpaceHero } from "./sections/SpaceHero";
import { SpaceWork } from "./sections/SpaceWork";
import { SpacePrinciples } from "./sections/SpacePrinciples";
import { SpaceAbout } from "./sections/SpaceAbout";
import { SpaceStack } from "./sections/SpaceStack";
import { SpaceContact } from "./sections/SpaceContact";

const SpaceScene = lazy(() => import("./scene/SpaceScene"));

export function SpacePortfolio() {
  const sceneStateRef = useRef(createInitialSceneState());
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);

  const handleActiveProjectChange = useCallback((index: number) => {
    setActiveProjectIndex(index);
    sceneStateRef.current.activeProjectIndex = index;
  }, []);

  useEffect(() => {
    sceneStateRef.current.activeProjectIndex = activeProjectIndex;
  }, [activeProjectIndex]);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      sceneStateRef.current.scrollProgress = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll)
      );
    };

    const updatePointer = (e: PointerEvent) => {
      sceneStateRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      sceneStateRef.current.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="relative min-h-screen bg-black text-white antialiased font-sans">
          {/* Lazy-loaded fixed Three.js canvas behind the entire document */}
          <Suspense fallback={<div className="space-fallback-stars" aria-hidden="true" />}>
            <SpaceScene sceneStateRef={sceneStateRef} />
          </Suspense>

          {/* Lightweight monochrome vignette & fine grain overlays */}
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[1] pointer-events-none space-vignette"
          />
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[1] pointer-events-none space-grain"
          />

          {/* Foreground DOM content */}
          <div className="relative z-10">
            <SpaceHeader />
            <main>
              <SpaceHero />
              <SpaceWork
                activeIndex={activeProjectIndex}
                onActiveChange={handleActiveProjectChange}
              />
              <SpacePrinciples />
              <SpaceAbout />
              <SpaceStack />
            </main>
            <SpaceContact />
          </div>
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
