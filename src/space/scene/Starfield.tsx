import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { SpaceSceneState } from "./spaceState";

interface StarfieldProps {
  sceneStateRef: RefObject<SpaceSceneState>;
  reducedMotion: boolean;
  isCompact: boolean;
}

function createStarTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(center, center, 0, center, center, center);
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.28, "rgba(255, 255, 255, 0.85)");
    gradient.addColorStop(0.65, "rgba(255, 255, 255, 0.18)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

interface LayerSpec {
  count: number;
  spreadX: number;
  spreadY: number;
  zMin: number;
  zMax: number;
  size: number;
  opacity: number;
  seed: number;
}

function buildStarGeometry(spec: LayerSpec): THREE.BufferGeometry {
  const rand = seededRandom(spec.seed);
  const positions = new Float32Array(spec.count * 3);
  const colors = new Float32Array(spec.count * 3);

  for (let i = 0; i < spec.count; i++) {
    const i3 = i * 3;
    // Keep a subtle clear corridor near the very center for foreground readability
    let x = (rand() - 0.5) * spec.spreadX;
    let y = (rand() - 0.5) * spec.spreadY;
    const r = Math.hypot(x, y);
    if (r < 2.2) {
      const push = 2.2 / (r + 0.15);
      x *= push;
      y *= push;
    }

    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = spec.zMin + rand() * (spec.zMax - spec.zMin);

    // Monochrome luminance variation from dim ash grey to crisp star white
    const brightness = 0.45 + Math.pow(rand(), 1.6) * 0.55;
    colors[i3] = brightness;
    colors[i3 + 1] = brightness;
    colors[i3 + 2] = brightness;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

export function Starfield({ sceneStateRef, reducedMotion, isCompact }: StarfieldProps) {
  const farRef = useRef<THREE.Points>(null);
  const midRef = useRef<THREE.Points>(null);
  const nearRef = useRef<THREE.Points>(null);
  const smoothScrollRef = useRef(0);

  const starTexture = useMemo(() => createStarTexture(), []);

  const layers = useMemo(() => {
    const scale = isCompact ? 0.48 : 1;
    const farGeo = buildStarGeometry({
      count: Math.round(2800 * scale),
      spreadX: 95,
      spreadY: 65,
      zMin: -95,
      zMax: 18,
      size: 0.14,
      opacity: 0.72,
      seed: 101,
    });
    const midGeo = buildStarGeometry({
      count: Math.round(1700 * scale),
      spreadX: 60,
      spreadY: 42,
      zMin: -82,
      zMax: 16,
      size: 0.22,
      opacity: 0.88,
      seed: 202,
    });
    const nearGeo = buildStarGeometry({
      count: Math.round(650 * scale),
      spreadX: 34,
      spreadY: 26,
      zMin: -65,
      zMax: 14,
      size: 0.34,
      opacity: 0.95,
      seed: 303,
    });
    return { farGeo, midGeo, nearGeo };
  }, [isCompact]);

  useEffect(() => {
    return () => {
      layers.farGeo.dispose();
      layers.midGeo.dispose();
      layers.nearGeo.dispose();
      starTexture.dispose();
    };
  }, [layers, starTexture]);

  useFrame((state, delta) => {
    if (reducedMotion) return;

    const dt = Math.min(delta, 0.05);
    const targetScroll = sceneStateRef.current.scrollProgress;
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, targetScroll, 1 - Math.exp(-5 * dt));

    const elapsed = state.clock.getElapsedTime();
    const scrollZ = smoothScrollRef.current * 44;

    if (farRef.current) {
      farRef.current.rotation.z = elapsed * 0.008;
      farRef.current.position.z = (scrollZ * 0.35) % 28;
    }

    if (midRef.current) {
      midRef.current.rotation.z = -elapsed * 0.014;
      midRef.current.position.z = (scrollZ * 0.65) % 28;
    }

    if (nearRef.current) {
      nearRef.current.rotation.z = elapsed * 0.02;
      nearRef.current.position.z = (scrollZ * 1.15) % 28;
    }
  });

  return (
    <group>
      <points ref={farRef} geometry={layers.farGeo} frustumCulled={false}>
        <pointsMaterial
          map={starTexture}
          size={0.16}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.72}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={midRef} geometry={layers.midGeo} frustumCulled={false}>
        <pointsMaterial
          map={starTexture}
          size={0.24}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.86}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <points ref={nearRef} geometry={layers.nearGeo} frustumCulled={false}>
        <pointsMaterial
          map={starTexture}
          size={0.34}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.94}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
