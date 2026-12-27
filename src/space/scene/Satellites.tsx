import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createRandom } from "./random";
import { buildRock } from "./rock";

interface SatelliteProps {
  radius: number;
  reducedMotion: boolean;
}

const MOONS = [
  { distance: 1.62, size: 0.15, speed: 0.16, phase: 0.5, lift: 0.16, color: "#cfc8bd" },
  { distance: 1.95, size: 0.1, speed: 0.12, phase: 2.7, lift: -0.2, color: "#b7a48f" },
  { distance: 2.25, size: 0.125, speed: 0.09, phase: 4.6, lift: 0.1, color: "#dcdde2" },
];

/** Rumi: one moon per flatmate. */
export function Moons({ radius, reducedMotion }: SatelliteProps) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const time = useRef(0);
  const rock = useMemo(() => buildRock(12, 0.07, 5), []);
  useEffect(() => () => rock.dispose(), [rock]);

  useFrame((_, delta) => {
    if (!reducedMotion) time.current += Math.min(delta, 0.05);
    MOONS.forEach((m, i) => {
      const a = m.phase + time.current * m.speed;
      refs.current[i]?.position.set(
        Math.cos(a) * m.distance,
        Math.sin(a + 1) * m.lift,
        Math.sin(a) * m.distance
      );
    });
  });

  return (
    <group scale={radius}>
      {MOONS.map((m, i) => (
        <mesh
          key={m.phase}
          ref={(el) => {
            refs.current[i] = el;
          }}
          geometry={rock}
          scale={m.size}
        >
          <meshStandardMaterial color={m.color} roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

const CONTAINERS = 46;
const CONTAINER_COLORS = ["#d9d2c5", "#ff8a4c", "#3f7f88", "#e8b04a", "#8b3f2c"];

/** Inventry: cargo in a single-file line. */
export function CargoLine({ radius, reducedMotion }: SatelliteProps) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const random = createRandom(12);
    const o = new THREE.Object3D();
    const color = new THREE.Color();
    for (let i = 0; i < CONTAINERS; i++) {
      const a = (i / CONTAINERS) * Math.PI * 2;
      o.position.set(Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5);
      o.rotation.set(0, -a, 0);
      o.scale.setScalar(1);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
      mesh.setColorAt(i, color.set(CONTAINER_COLORS[Math.floor(random() * CONTAINER_COLORS.length)]));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y -= Math.min(delta, 0.05) * 0.07;
  });

  return (
    <group scale={radius} rotation={[0.1, 0, -0.12]}>
      <instancedMesh ref={ref} args={[undefined, undefined, CONTAINERS]} frustumCulled={false}>
        <boxGeometry args={[0.052, 0.056, 0.125]} />
        <meshStandardMaterial roughness={0.7} metalness={0.15} />
      </instancedMesh>
    </group>
  );
}

const FRAMES = 44;

/** Flow Batch Automator: frames spiralling down to one landing spot. */
export function FrameSpiral({ radius, reducedMotion }: SatelliteProps) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const time = useRef(0);
  const scratch = useMemo(() => new THREE.Object3D(), []);

  useFrame((_, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    if (!reducedMotion) time.current += Math.min(delta, 0.05);
    for (let i = 0; i < FRAMES; i++) {
      const t = (i / FRAMES + time.current * 0.012) % 1;
      const a = t * Math.PI * 4.4;
      const r = 1.02 + 1.05 * Math.pow(1 - t, 1.5);
      scratch.position.set(Math.cos(a) * r, 0.42 * (1 - t), Math.sin(a) * r);
      scratch.rotation.set(0, -a + Math.PI / 2, 0.25);
      const fade = THREE.MathUtils.smoothstep(t, 0, 0.08) * (1 - THREE.MathUtils.smoothstep(t, 0.95, 1));
      scratch.scale.setScalar(Math.max(fade, 0.0001));
      scratch.updateMatrix();
      mesh.setMatrixAt(i, scratch.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <group scale={radius}>
      <instancedMesh ref={ref} args={[undefined, undefined, FRAMES]} frustumCulled={false}>
        <boxGeometry args={[0.13, 0.078, 0.004]} />
        <meshStandardMaterial color="#f4e9dc" emissive="#ff9a5c" emissiveIntensity={0.22} roughness={0.5} />
      </instancedMesh>
    </group>
  );
}
