import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { SpaceSceneState } from "./spaceState";

interface ProjectOrbitProps {
  sceneStateRef: RefObject<SpaceSceneState>;
  reducedMotion: boolean;
}

interface OrbitSpec {
  radius: number;
  speed: number;
  phase: number;
  tiltX: number;
  tiltZ: number;
  kind: "octa" | "dodeca" | "knot" | "cube" | "icosa" | "torus";
}

// One distinct wireframe body per project in plainProjects (6 total)
const ORBIT_SPECS: OrbitSpec[] = [
  { radius: 2.0, speed: 0.22, phase: 0.2, tiltX: 0.18, tiltZ: 0.08, kind: "octa" },
  { radius: 2.65, speed: 0.17, phase: 1.35, tiltX: -0.22, tiltZ: 0.14, kind: "dodeca" },
  { radius: 3.25, speed: 0.14, phase: 2.5, tiltX: 0.28, tiltZ: -0.18, kind: "knot" },
  { radius: 3.85, speed: 0.12, phase: 3.65, tiltX: -0.15, tiltZ: -0.22, kind: "cube" },
  { radius: 4.45, speed: 0.1, phase: 4.8, tiltX: 0.24, tiltZ: 0.2, kind: "icosa" },
  { radius: 5.05, speed: 0.085, phase: 5.85, tiltX: -0.28, tiltZ: 0.1, kind: "torus" },
];

function createBodyGeometry(kind: OrbitSpec["kind"]): THREE.BufferGeometry {
  switch (kind) {
    case "octa":
      return new THREE.OctahedronGeometry(0.42, 0);
    case "dodeca":
      return new THREE.DodecahedronGeometry(0.4, 0);
    case "knot":
      return new THREE.TorusKnotGeometry(0.28, 0.085, 48, 8);
    case "cube":
      return new THREE.BoxGeometry(0.56, 0.56, 0.56);
    case "icosa":
      return new THREE.IcosahedronGeometry(0.42, 1);
    case "torus":
      return new THREE.TorusGeometry(0.36, 0.11, 10, 28);
  }
}

function buildOrbitTrack(radius: number): THREE.BufferGeometry {
  const segments = 96;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(t) * radius, 0, Math.sin(t) * radius));
  }
  return new THREE.BufferGeometry().setFromPoints(pts);
}

export function ProjectOrbit({ sceneStateRef, reducedMotion }: ProjectOrbitProps) {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRefs = useRef<(THREE.Group | null)[]>([]);
  const meshMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const coreMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const { viewport } = useThree();
  const isWide = viewport.width >= 9;

  const assets = useMemo(() => {
    const bodyGeos = ORBIT_SPECS.map((s) => createBodyGeometry(s.kind));
    const trackGeos = ORBIT_SPECS.map((s) => buildOrbitTrack(s.radius));
    const reticleGeo = buildOrbitTrack(0.68);
    const coreGeo = new THREE.OctahedronGeometry(0.34, 1);

    const tracks = trackGeos.map((geo) => {
      const mat = new THREE.LineBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.08,
      });
      return { line: new THREE.Line(geo, mat), mat, geo };
    });

    const reticles = ORBIT_SPECS.map(() => {
      const mat = new THREE.LineBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0,
      });
      return { line: new THREE.Line(reticleGeo, mat), mat };
    });

    return { bodyGeos, tracks, reticles, reticleGeo, coreGeo };
  }, []);

  useEffect(() => {
    return () => {
      assets.bodyGeos.forEach((g) => g.dispose());
      assets.tracks.forEach((t) => {
        t.geo.dispose();
        t.mat.dispose();
      });
      assets.reticles.forEach((r) => r.mat.dispose());
      assets.reticleGeo.dispose();
      assets.coreGeo.dispose();
    };
  }, [assets]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();
    const { scrollProgress, activeProjectIndex } = sceneStateRef.current;

    // Fade in smoothly as the viewer enters the Work section, soften afterward
    const enter = THREE.MathUtils.smoothstep(scrollProgress, 0.1, 0.24);
    const exit = 1 - THREE.MathUtils.smoothstep(scrollProgress, 0.62, 0.8);
    const sectionVisibility = enter * (0.28 + 0.72 * exit);

    if (rootRef.current) {
      const targetX = isWide ? 2.9 : 0;
      const targetY = isWide ? 0.1 : -0.3;
      const targetZ = -5.4 - (1 - enter) * 4;
      const factor = reducedMotion ? 1 : 1 - Math.exp(-4.5 * dt);

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, factor);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, factor);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, factor);
      rootRef.current.scale.setScalar(isWide ? 1 : 0.68);
      rootRef.current.visible = sectionVisibility > 0.01;
    }

    if (coreMatRef.current) {
      coreMatRef.current.opacity = 0.35 * sectionVisibility;
    }

    ORBIT_SPECS.forEach((spec, idx) => {
      const isActive = activeProjectIndex === idx;
      const bodyGroup = bodyRefs.current[idx];
      const angle = spec.phase + (reducedMotion ? 0 : elapsed * spec.speed);

      if (bodyGroup) {
        const x = Math.cos(angle) * spec.radius;
        const z = Math.sin(angle) * spec.radius;
        bodyGroup.position.set(x, 0, z);

        if (!reducedMotion) {
          const spin = isActive ? 0.85 : 0.25;
          bodyGroup.rotation.y += dt * spin;
          bodyGroup.rotation.x += dt * (spin * 0.45);
        }

        const targetScale = isActive ? 1.55 : activeProjectIndex >= 0 ? 0.85 : 1;
        const nextScale = THREE.MathUtils.lerp(bodyGroup.scale.x, targetScale, 1 - Math.exp(-6 * dt));
        bodyGroup.scale.setScalar(nextScale);
      }

      const mat = meshMatRefs.current[idx];
      if (mat) {
        const targetOpacity = (isActive ? 0.94 : activeProjectIndex >= 0 ? 0.22 : 0.42) * sectionVisibility;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 1 - Math.exp(-6 * dt));
      }

      const track = assets.tracks[idx];
      const trackOpacity = (isActive ? 0.34 : 0.09) * sectionVisibility;
      track.mat.opacity = THREE.MathUtils.lerp(track.mat.opacity, trackOpacity, 1 - Math.exp(-6 * dt));

      const reticle = assets.reticles[idx];
      const targetReticle = (isActive ? 0.65 : 0) * sectionVisibility;
      reticle.mat.opacity = THREE.MathUtils.lerp(reticle.mat.opacity, targetReticle, 1 - Math.exp(-6 * dt));
    });
  });

  return (
    <group ref={rootRef} position={[isWide ? 2.9 : 0, 0.1, -5.4]} rotation={[0.48, -0.25, -0.14]}>
      {/* Central gravity anchor */}
      <mesh geometry={assets.coreGeo}>
        <meshBasicMaterial ref={coreMatRef} color="#ffffff" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Six orbiting wireframe project bodies */}
      {ORBIT_SPECS.map((spec, idx) => (
        <group key={spec.kind} rotation={[spec.tiltX, 0, spec.tiltZ]}>
          <primitive object={assets.tracks[idx].line} />
          <group
            ref={(el) => {
              bodyRefs.current[idx] = el;
            }}
          >
            <mesh geometry={assets.bodyGeos[idx]}>
              <meshBasicMaterial
                ref={(el) => {
                  meshMatRefs.current[idx] = el;
                }}
                color="#ffffff"
                wireframe
                transparent
                opacity={0.4}
              />
            </mesh>
            <primitive object={assets.reticles[idx].line} rotation={[Math.PI / 2, 0, 0]} />
          </group>
        </group>
      ))}
    </group>
  );
}
