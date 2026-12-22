import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { SpaceSceneState } from "./spaceState";

interface WireframePlanetProps {
  sceneStateRef: RefObject<SpaceSceneState>;
  reducedMotion: boolean;
}

function buildRingLineGeometry(radius: number, segments = 128): THREE.BufferGeometry {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

function buildRingDustGeometry(count: number, innerR: number, outerR: number): THREE.BufferGeometry {
  const positions = new Float32Array(count * 3);
  let seed = 7771;
  const rand = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };

  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    const radius = innerR + rand() * (outerR - innerR);
    const height = (rand() - 0.5) * 0.09;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = height;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  return geometry;
}

export function WireframePlanet({ sceneStateRef, reducedMotion }: WireframePlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const outerCageRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const primaryWireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const outerWireMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const dustMatRef = useRef<THREE.PointsMaterial>(null);

  const { viewport } = useThree();
  const isWide = viewport.width >= 9;

  const geometries = useMemo(() => {
    const core = new THREE.IcosahedronGeometry(2.02, 4);
    const wire = new THREE.IcosahedronGeometry(2.06, 3);
    const cage = new THREE.IcosahedronGeometry(2.48, 1);
    const ringInner = buildRingLineGeometry(2.95, 120);
    const ringMid = buildRingLineGeometry(3.48, 140);
    const ringOuter = buildRingLineGeometry(4.05, 160);
    const meridian = buildRingLineGeometry(2.58, 96);
    const dust = buildRingDustGeometry(360, 2.85, 4.2);
    return { core, wire, cage, ringInner, ringMid, ringOuter, meridian, dust };
  }, []);

  const ringLines = useMemo(() => {
    const innerMat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.42 });
    const midMat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.22 });
    const outerMat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.14 });
    const meridianMat = new THREE.LineBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.16 });

    return {
      inner: new THREE.Line(geometries.ringInner, innerMat),
      mid: new THREE.Line(geometries.ringMid, midMat),
      outer: new THREE.Line(geometries.ringOuter, outerMat),
      meridian: new THREE.Line(geometries.meridian, meridianMat),
      materials: [innerMat, midMat, outerMat, meridianMat],
    };
  }, [geometries]);

  const ringMaterialsRef = useRef<THREE.LineBasicMaterial[]>([]);
  useEffect(() => {
    ringMaterialsRef.current = ringLines.materials;
  }, [ringLines]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      ringLines.materials.forEach((m) => m.dispose());
    };
  }, [geometries, ringLines]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scroll = sceneStateRef.current.scrollProgress;

    // Hero planet stays prominent at top, then gracefully drifts away as you enter Work
    const heroFade = THREE.MathUtils.clamp(1 - scroll / 0.26, 0, 1);
    const easedFade = heroFade * heroFade;

    if (groupRef.current) {
      const baseX = isWide ? 2.65 : 0;
      const baseY = isWide ? -0.1 : 0.6;
      const targetX = baseX + (1 - heroFade) * (isWide ? 2.2 : 0.4);
      const targetY = baseY + (1 - heroFade) * 2.6;
      const targetZ = -1.6 - (1 - heroFade) * 6.5;
      const targetScale = (isWide ? 1 : 0.72) * (0.45 + 0.55 * heroFade);

      const factor = reducedMotion ? 1 : 1 - Math.exp(-5 * dt);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, factor);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, factor);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, factor);
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, factor)
      );
      groupRef.current.visible = easedFade > 0.01;
    }

    if (!reducedMotion) {
      if (coreMeshRef.current) {
        coreMeshRef.current.rotation.y += dt * 0.09;
        coreMeshRef.current.rotation.x += dt * 0.025;
      }
      if (outerCageRef.current) {
        outerCageRef.current.rotation.y -= dt * 0.05;
        outerCageRef.current.rotation.z += dt * 0.02;
      }
      if (ringsRef.current) {
        ringsRef.current.rotation.y += dt * 0.06;
      }
    }

    if (primaryWireMatRef.current) {
      primaryWireMatRef.current.opacity = 0.42 * easedFade;
    }
    if (outerWireMatRef.current) {
      outerWireMatRef.current.opacity = 0.13 * easedFade;
    }
    if (dustMatRef.current) {
      dustMatRef.current.opacity = 0.62 * easedFade;
    }

    const baseOpacities = [0.42, 0.22, 0.14, 0.16];
    ringMaterialsRef.current.forEach((mat, i) => {
      mat.opacity = baseOpacities[i] * easedFade;
    });
  });

  return (
    <group ref={groupRef} position={[isWide ? 2.65 : 0, isWide ? -0.1 : 0.6, -1.6]}>
      {/* Matte black occlusion core gives real 3D silhouette depth */}
      <mesh geometry={geometries.core}>
        <meshBasicMaterial color="#030303" />
      </mesh>

      {/* Primary geodesic wireframe sphere */}
      <mesh ref={coreMeshRef} geometry={geometries.wire}>
        <meshBasicMaterial
          ref={primaryWireMatRef}
          color="#ffffff"
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Counter-rotating outer polyhedral cage */}
      <mesh ref={outerCageRef} geometry={geometries.cage}>
        <meshBasicMaterial
          ref={outerWireMatRef}
          color="#ffffff"
          wireframe
          transparent
          opacity={0.13}
        />
      </mesh>

      {/* Tilted orbital rings + particulate dust */}
      <group ref={ringsRef} rotation={[0.42, 0.18, -0.26]}>
        <primitive object={ringLines.inner} />
        <primitive object={ringLines.mid} />
        <primitive object={ringLines.outer} />
        <points geometry={geometries.dust}>
          <pointsMaterial
            ref={dustMatRef}
            color="#ffffff"
            size={0.045}
            sizeAttenuation
            transparent
            opacity={0.62}
            depthWrite={false}
          />
        </points>
      </group>

      {/* Polar meridian reticle */}
      <group rotation={[Math.PI / 2, 0.35, 0.25]}>
        <primitive object={ringLines.meridian} />
      </group>
    </group>
  );
}
