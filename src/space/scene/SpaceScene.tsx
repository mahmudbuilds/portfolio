import { useEffect, useMemo, useState, type RefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { worlds } from "../worlds";
import { AsteroidBelt } from "./AsteroidBelt";
import { createMaps, createSkyTarget, paintMaps, SKY_SURFACE, type PaintJob } from "./bake";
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
  onError: () => void;
}

interface SystemProps extends SceneProps {
  reducedMotion: boolean;
  compact: boolean;
}

function System({ flightRef, onReady, onError, reducedMotion, compact }: SystemProps) {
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

  useEffect(() => {
    const abort = new AbortController();
    const jobs: PaintJob[] = [{ target: maps.sky, surface: SKY_SURFACE, pass: 0 }];
    worlds.forEach((w, i) => {
      jobs.push({ target: maps.planets[i].albedo, surface: w.surface, pass: 0 });
      jobs.push({ target: maps.planets[i].detail, surface: w.surface, pass: 1 });
    });
    paintMaps(gl, jobs, abort.signal).then(
      () => {
        if (abort.signal.aborted) return;
        setPainted(true);
        onReady();
        invalidate();
      },
      () => {
        if (!abort.signal.aborted) onError();
      }
    );
    return () => abort.abort();
  }, [gl, invalidate, maps, onError, onReady]);

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("webglcontextlost", onError);
    gl.debug.onShaderError = (context, program, _vertex, fragment) => {
      console.error("Space shader failed", context.getProgramInfoLog(program), context.getShaderInfoLog(fragment));
      onError();
    };
    return () => canvas.removeEventListener("webglcontextlost", onError);
  }, [gl, onError]);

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

export default function SpaceScene({ flightRef, onReady, onError }: SceneProps) {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const compact = useMediaQuery("(max-width: 767px), (pointer: coarse)");
  const maxDpr = Math.min(window.devicePixelRatio, compact ? 1.5 : 1.75);
  const [dpr, setDpr] = useState(maxDpr);

  // Browsers already pause the loop in hidden tabs.
  return (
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
        <System flightRef={flightRef} onReady={onReady} onError={onError} reducedMotion={reducedMotion} compact={compact} />
      </Canvas>
  );
}
