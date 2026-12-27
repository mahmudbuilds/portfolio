import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createRandom } from "./random";
import { buildRock } from "./rock";

const BELT_RADIUS = 96;
const SHAPES = 3;

/** A stretch of asteroid belt between the last planet and the edge of the system. */
export function AsteroidBelt({ compact, reducedMotion }: { compact: boolean; reducedMotion: boolean }) {
  const perShape = compact ? 90 : 220;
  const groupRef = useRef<THREE.Group>(null);
  const refs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const rocks = useMemo(() => Array.from({ length: SHAPES }, (_, i) => buildRock(20 + i, 0.24)), []);
  useEffect(() => () => rocks.forEach((r) => r.dispose()), [rocks]);

  useLayoutEffect(() => {
    const random = createRandom(303);
    const o = new THREE.Object3D();
    refs.current.forEach((mesh) => {
      if (!mesh) return;
      for (let i = 0; i < perShape; i++) {
        const a = THREE.MathUtils.degToRad(66 + random() * 100);
        const r = BELT_RADIUS + (random() + random() - 1) * 13;
        o.position.set(Math.cos(a) * r, (random() + random() - 1) * 4.5 - 1, Math.sin(a) * r);
        o.rotation.set(random() * 6, random() * 6, random() * 6);
        const s = 0.08 + Math.pow(random(), 6) * 1.1;
        o.scale.set(s, s * (0.6 + random() * 0.4), s * (0.7 + random() * 0.5));
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    });
  }, [perShape]);

  useFrame((_, delta) => {
    if (groupRef.current && !reducedMotion) groupRef.current.rotation.y -= Math.min(delta, 0.05) * 0.0022;
  });

  return (
    <group ref={groupRef}>
      {rocks.map((rock, i) => (
        <instancedMesh
          key={rock.uuid}
          ref={(el) => {
            refs.current[i] = el;
          }}
          args={[rock, undefined, perShape]}
          frustumCulled={false}
        >
          <meshStandardMaterial color={["#8d8175", "#6f675f", "#a08a74"][i]} roughness={1} />
        </instancedMesh>
      ))}
    </group>
  );
}
