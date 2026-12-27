import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createRandom } from "./random";

const SKY_FRAGMENT = /* glsl */ `
varying vec2 vUv;
uniform sampler2D uSky;
void main(){
  vec3 c=texture2D(uSky,vUv).rgb;
  gl_FragColor=vec4(pow(c*c,vec3(1.0/2.2)),1.0);
}
`;
const SKY_VERTEX = /* glsl */ `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`;

const STAR_VERTEX = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aPhase;
uniform float uTime;
uniform float uScale;
varying vec3 vColor;
void main(){
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  float twinkle=1.0+0.22*sin(uTime*(0.6+aPhase)+aPhase*40.0);
  vColor=aColor*twinkle;
  gl_PointSize=max(aSize*uScale,1.4);
}
`;
const STAR_FRAGMENT = /* glsl */ `
varying vec3 vColor;
void main(){
  float d=length(gl_PointCoord-0.5)*2.0;
  float a=exp(-d*d*5.0)*smoothstep(1.0,0.7,d);
  gl_FragColor=vec4(vColor*a,1.0);
}
`;

// Each speck is a line whose tail trails behind by the distance flown, so speed reads as streaks.
const DUST_VERTEX = /* glsl */ `
attribute float aTail;
uniform vec3 uCamera;
uniform vec3 uTravel;
varying float vAlpha;
const float BOX=26.0;
void main(){
  vec3 p=mod(position-uCamera+BOX*0.5,BOX)-BOX*0.5;
  float d=length(p);
  p+=uTravel*aTail;
  float speed=length(uTravel);
  vAlpha=smoothstep(0.03,0.6,speed)*(1.0-aTail)*smoothstep(BOX*0.5,4.0,d)*smoothstep(0.6,2.0,d)*0.7;
  gl_Position=projectionMatrix*viewMatrix*vec4(p+uCamera,1.0);
}
`;
const DUST_FRAGMENT = /* glsl */ `
varying float vAlpha;
void main(){ gl_FragColor=vec4(vec3(1.0,0.95,0.88)*vAlpha,1.0); }
`;

const STAR_COLORS: [number, number, number][] = [
  [0.72, 0.82, 1.0],
  [1.0, 1.0, 1.0],
  [1.0, 0.95, 0.86],
  [1.0, 0.8, 0.62],
];

function buildStars(count: number): THREE.BufferGeometry {
  const random = createRandom(41);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const axis = new THREE.Vector3(0.35, 0.84, -0.42).normalize();
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    v.set(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1).normalize();
    // Pull part of the field towards the Milky Way band.
    if (random() < 0.45) v.addScaledVector(axis, -v.dot(axis) * (0.6 + 0.35 * random())).normalize();
    v.multiplyScalar(500).toArray(positions, i * 3);
    // Real skies have many faint stars and very few bright ones.
    const magnitude = Math.pow(random(), 9);
    const c = STAR_COLORS[Math.floor(random() * STAR_COLORS.length)];
    const brightness = 0.22 + 0.4 * random() + magnitude * 0.6;
    colors.set([c[0] * brightness, c[1] * brightness, c[2] * brightness], i * 3);
    sizes[i] = 1.7 + magnitude * 6;
    phases[i] = random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  g.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
  g.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  g.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  return g;
}

function buildDust(count: number): THREE.BufferGeometry {
  const random = createRandom(97);
  const positions = new Float32Array(count * 6);
  const tails = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const p = [random() * 26, random() * 26, random() * 26];
    positions.set([...p, ...p], i * 6);
    tails[i * 2 + 1] = 1;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  g.setAttribute("aTail", new THREE.BufferAttribute(tails, 1));
  return g;
}

interface SkyProps {
  texture: THREE.Texture;
  compact: boolean;
  reducedMotion: boolean;
}

export function Sky({ texture, compact, reducedMotion }: SkyProps) {
  const groupRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.LineSegments>(null);
  const previous = useRef<THREE.Vector3 | null>(null);

  const assets = useMemo(() => {
    const additive = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
    return {
      stars: buildStars(compact ? 3200 : 6500),
      dust: buildDust(compact ? 260 : 620),
      skyMaterial: new THREE.ShaderMaterial({
        vertexShader: SKY_VERTEX,
        fragmentShader: SKY_FRAGMENT,
        uniforms: { uSky: { value: texture } },
        side: THREE.BackSide,
        depthWrite: false,
      }),
      starMaterial: new THREE.ShaderMaterial({
        vertexShader: STAR_VERTEX,
        fragmentShader: STAR_FRAGMENT,
        uniforms: { uTime: { value: 0 }, uScale: { value: 1 } },
        ...additive,
      }),
      dustMaterial: new THREE.ShaderMaterial({
        vertexShader: DUST_VERTEX,
        fragmentShader: DUST_FRAGMENT,
        uniforms: { uCamera: { value: new THREE.Vector3() }, uTravel: { value: new THREE.Vector3() } },
        ...additive,
      }),
    };
  }, [compact, texture]);

  useEffect(() => () => Object.values(assets).forEach((a) => a.dispose()), [assets]);

  useFrame((state) => {
    const camera = state.camera.position;
    groupRef.current?.position.copy(camera);
    if (starsRef.current) {
      const u = (starsRef.current.material as THREE.ShaderMaterial).uniforms;
      u.uScale.value = state.gl.getPixelRatio();
      u.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    }
    if (dustRef.current) {
      const u = (dustRef.current.material as THREE.ShaderMaterial).uniforms;
      previous.current ??= camera.clone();
      u.uTravel.value.subVectors(previous.current, camera).multiplyScalar(1.6).clampLength(0, 3.5);
      if (reducedMotion) u.uTravel.value.set(0, 0, 0);
      u.uCamera.value.copy(camera);
      previous.current.copy(camera);
    }
  });

  return (
    <>
      <group ref={groupRef} renderOrder={-10}>
        <mesh material={assets.skyMaterial} renderOrder={-10} frustumCulled={false}>
          <sphereGeometry args={[520, 48, 32]} />
        </mesh>
        <points ref={starsRef} geometry={assets.stars} material={assets.starMaterial} renderOrder={-9} frustumCulled={false} />
      </group>
      <lineSegments ref={dustRef} geometry={assets.dust} material={assets.dustMaterial} frustumCulled={false} />
    </>
  );
}
