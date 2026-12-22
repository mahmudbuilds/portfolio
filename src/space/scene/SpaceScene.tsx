import { Component, useEffect, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SpaceSceneState } from "./spaceState";
import { Starfield } from "./Starfield";
import { WireframePlanet } from "./WireframePlanet";
import { ProjectOrbit } from "./ProjectOrbit";

interface SpaceSceneProps {
  sceneStateRef: RefObject<SpaceSceneState>;
}

function CameraRig({
  sceneStateRef,
  reducedMotion,
}: {
  sceneStateRef: RefObject<SpaceSceneState>;
  reducedMotion: boolean;
}) {
  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const { scrollProgress, pointerX, pointerY } = sceneStateRef.current;

    // Gentle forward drift along Z paired with subtle pointer parallax
    const targetX = pointerX * 0.55 + Math.sin(scrollProgress * Math.PI * 1.5) * 0.4;
    const targetY = -pointerY * 0.35 - scrollProgress * 0.8;
    const targetZ = 8.4 - scrollProgress * 4.2;

    const factor = 1 - Math.exp(-3.5 * dt);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, factor);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, factor);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, factor);
    state.camera.lookAt(0, -scrollProgress * 0.4, -4.5);
  });

  return null;
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <div className="space-fallback-stars" aria-hidden="true" />;
    }
    return this.props.children;
  }
}

export default function SpaceScene({ sceneStateRef }: SpaceSceneProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const updateSize = () => setIsCompact(window.innerWidth < 768);
    updateSize();
    window.addEventListener("resize", updateSize);

    const updateVisibility = () => setIsVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      mq.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", updateSize);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const frameloop = !isVisible ? "never" : reducedMotion ? "demand" : "always";

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none bg-black">
      <SceneErrorBoundary>
        <Canvas
          dpr={[1, 1.75]}
          frameloop={frameloop}
          camera={{ position: [0, 0, 8.4], fov: 46, near: 0.1, far: 160 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
        >
          <color attach="background" args={["#000000"]} />
          <fog attach="fog" args={["#000000", 14, 92]} />
          <CameraRig sceneStateRef={sceneStateRef} reducedMotion={reducedMotion} />
          <Starfield
            sceneStateRef={sceneStateRef}
            reducedMotion={reducedMotion}
            isCompact={isCompact}
          />
          <WireframePlanet sceneStateRef={sceneStateRef} reducedMotion={reducedMotion} />
          <ProjectOrbit sceneStateRef={sceneStateRef} reducedMotion={reducedMotion} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
