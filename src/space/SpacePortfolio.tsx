import { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { SmoothScroll } from "../components/cinematic/SmoothScroll";
import { plainProjects } from "../data/conceptsData";
import { createFlight } from "./scene/flight";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { FlightPath } from "./sections/FlightPath";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Landing } from "./sections/Landing";
import { Rules } from "./sections/Rules";
import { StarChart } from "./sections/StarChart";
import { WorldStop } from "./sections/WorldStop";
import { SceneBoundary } from "./SceneBoundary";
import { useFlightPath } from "./useFlightPath";

const loadScene = () => import("./scene/SpaceScene");
// Starts downloading straight away, and tries once more if the connection drops.
const firstLoad = loadScene().catch(
  () => new Promise<Awaited<ReturnType<typeof loadScene>>>((resolve, reject) => {
    window.setTimeout(() => loadScene().then(resolve, reject), 2500);
  })
);
// Handled by SceneBoundary; this stops a failure from being reported twice.
firstLoad.catch(() => undefined);
const SpaceScene = lazy(() => firstLoad);

export type SceneStatus = "loading" | "ready" | "failed";

function supportsWebGL(): boolean {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return context !== null;
  } catch {
    return false;
  }
}

export function SpacePortfolio() {
  const flightRef = useRef(createFlight());
  const rootRef = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<SceneStatus>(() => (supportsWebGL() ? "loading" : "failed"));
  const ready = scene === "ready";
  const [landed, setLanded] = useState(-1);
  const active = useFlightPath(flightRef, rootRef);

  useEffect(() => {
    flightRef.current.landed = landed;
    flightRef.current.invalidate?.();
  }, [landed]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      flightRef.current.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      flightRef.current.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const handleReady = useCallback(() => setScene("ready"), []);
  const handleError = useCallback(() => setScene("failed"), []);
  const takeOff = useCallback(() => setLanded(-1), []);

  return (
    <SmoothScroll paused={landed >= 0}>
      <div ref={rootRef} className="relative">
        <div aria-hidden="true" className="still-sky fixed inset-0 bg-void">
          {scene !== "failed" && (
            <div className={`h-full transition-opacity duration-[1600ms] ${ready ? "opacity-100" : "opacity-0"}`}>
              <SceneBoundary onError={handleError}>
                <Suspense fallback={null}>
                  <SpaceScene flightRef={flightRef} onReady={handleReady} onError={handleError} />
                </Suspense>
              </SceneBoundary>
            </div>
          )}
        </div>

        <div
          className={`relative transition-opacity duration-500 ${landed >= 0 ? "opacity-0" : "opacity-100"}`}
        >
          <Header />
          <main>
            <Hero flightRef={flightRef} scene={scene} />
            {plainProjects.map((project, index) => (
              <WorldStop
                key={project.id}
                project={project}
                index={index}
                flightRef={flightRef}
                canSpin={ready}
                onLand={setLanded}
              />
            ))}
            <Rules />
            <About />
            <StarChart />
          </main>
          <Contact />
          <FlightPath active={active} />
        </div>

        {landed >= 0 && <Landing index={landed} onClose={takeOff} />}
      </div>
    </SmoothScroll>
  );
}
