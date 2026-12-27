import { Component, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { worlds } from "../worlds";
import { AsteroidBelt } from "./AsteroidBelt";
import { createBaker, createMaps, createSkyTarget, SKY_SURFACE, type Baker } from "./bake";
import { BlackHole } from "./BlackHole";
import { CameraRig } from "./CameraRig";
import { FOV, type Flight } from "./flight";
import { Orbits } from "./Orbits";
import { Planet } from "./Planet";
import { Rings } from "./Rings";
import { CargoLine, FrameSpiral, Moons } from "./Satellites";
import { Sky } from "./Sky";
import { Sun } from "./Sun";

interface SceneProps {
  flightRef: RefObject<Flight>;
  onReady: () => void;
}

interface SystemProps extends SceneProps {
  reducedMotion: boolean;
  compact: boolean;
}

function System({ flightRef, onReady, reducedMotion, compact }: SystemProps) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const [painted, setPainted] = useState(false);

  const maps = useMemo(() => {
    const width = Math.min(compact ? 1024 : 2048, gl.capabilities.maxTextureSize);
    const anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    return { planets: worlds.map(() => createMaps(width, anisotropy)), sky: createSkyTarget(width) };
  }, [compact, gl]);

  useEffect(
    () => () => {
      maps.planets.forEach((m) => {
        m.albedo.dispose();
        m.detail.dispose();
      });
      maps.sky.dispose();
    },
    [maps]
  );

  const queue = useRef<{ baker: Baker; jobs: (() => void)[] } | null>(null);
  useEffect(() => {
    const baker = createBaker(gl);
    const jobs = [() => baker.paint(maps.sky, SKY_SURFACE, 0)];
    worlds.forEach((w, i) => {
      jobs.push(() => baker.paint(maps.planets[i].albedo, w.surface, 0));
      jobs.push(() => baker.paint(maps.planets[i].detail, w.surface, 1));
    });
    queue.current = { baker, jobs };
    invalidate();
    return () => {
      baker.dispose();
      queue.current = null;
    };
  }, [gl, invalidate, maps]);

  // One map per frame keeps the page responsive while the planets are painted.
  useFrame(() => {
    const q = queue.current;
    if (!q || q.jobs.length === 0) return;
    q.jobs.shift()?.();
    if (q.jobs.length === 0) {
      setPainted(true);
      onReady();
    }
    invalidate();
  });

  useEffect(() => {
    const flight = flightRef.current;
    flight.invalidate = invalidate;
    return () => {
      flight.invalidate = null;
    };
  }, [flightRef, invalidate]);

  return (
    <>
      <CameraRig flightRef={flightRef} reducedMotion={reducedMotion} />
      <ambientLight intensity={0.05} />
      {painted && (
        <>
          <Sky texture={maps.sky.texture} compact={compact} reducedMotion={reducedMotion} />
          <Sun reducedMotion={reducedMotion} />
          <Orbits />
          {worlds.map((w, i) => (
            <Planet key={w.id} index={i} maps={maps.planets[i]} flightRef={flightRef} reducedMotion={reducedMotion}>
              {w.id === "rumi" && <Moons radius={w.radius} reducedMotion={reducedMotion} />}
              {w.id === "resonance" && (
                <Rings index={i} radius={w.radius} compact={compact} reducedMotion={reducedMotion} />
              )}
              {w.id === "inventry" && <CargoLine radius={w.radius} reducedMotion={reducedMotion} />}
              {w.id === "flow-batch-automator" && (
                <FrameSpiral radius={w.radius} reducedMotion={reducedMotion} />
              )}
            </Planet>
          ))}
          <AsteroidBelt compact={compact} reducedMotion={reducedMotion} />
          <BlackHole sky={maps.sky.texture} compact={compact} reducedMotion={reducedMotion} />
        </>
      )}
    </>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export default function SpaceScene({ flightRef, onReady }: SceneProps) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const compact = useMediaQuery("(max-width: 767px), (pointer: coarse)");
  const maxDpr = Math.min(window.devicePixelRatio, compact ? 1.5 : 1.75);
  const [dpr, setDpr] = useState(maxDpr);

  // Browsers already pause the loop in hidden tabs.
  return (
    <SceneErrorBoundary onError={onReady}>
      <Canvas
        flat
        dpr={dpr}
        frameloop={reducedMotion ? "demand" : "always"}
        camera={{ fov: FOV, near: 0.05, far: 1200 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#04050a"]} />
        <PerformanceMonitor
          flipflops={3}
          onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))}
          onIncline={() => setDpr((d) => Math.min(maxDpr, d + 0.25))}
          onFallback={() => setDpr(1)}
        />
        <System flightRef={flightRef} onReady={onReady} reducedMotion={reducedMotion} compact={compact} />
      </Canvas>
    </SceneErrorBoundary>
  );
}
