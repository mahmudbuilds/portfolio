import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { worldPositions } from "./flight";
import { createRandom } from "./random";

// Travelling waves with an uneven envelope, which is roughly what speech looks like.
const WAVE = /* glsl */ `
uniform float uTime;
float wave(float a,float r){
  float syllable=pow(0.5+0.5*sin(a*3.0-uTime*0.35+1.7*sin(a*2.0)),2.0);
  float carrier=sin(a*46.0-uTime*2.2)+0.6*sin(a*83.0-uTime*3.1+r*5.0);
  float band=exp(-pow((r-2.02)*3.2,2.0));
  return syllable*carrier*band*0.085;
}
`;

const SHADOW = /* glsl */ `
uniform vec3 uCenter;
uniform float uRadius;
float sunlight(vec3 w){
  vec3 L=normalize(-uCenter);
  vec3 q=w-uCenter;
  float along=dot(q,L);
  float off=length(q-L*along)/uRadius;
  return along>0.0 ? 1.0 : smoothstep(0.96,1.05,off);
}
`;

const VERTEX = /* glsl */ `
attribute vec3 aRing;
varying vec3 vColor;
uniform float uScale;
${WAVE}
${SHADOW}
void main(){
  float r=aRing.x,a=aRing.y+uTime*0.03/r;
  vec3 p=vec3(cos(a)*r,position.y+wave(aRing.y,r),sin(a)*r);
  vec4 w=modelMatrix*vec4(p,1.0);
  vec4 mv=viewMatrix*w;
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(aRing.z*uScale/-mv.z,1.0,7.0);
  float tone=0.5+0.5*sin(r*24.0);
  vColor=mix(vec3(0.72,0.40,0.36),vec3(1.0,0.86,0.74),tone)*(0.06+0.94*sunlight(w.xyz));
}
`;
const FRAGMENT = /* glsl */ `
varying vec3 vColor;
void main(){
  float d=length(gl_PointCoord-0.5)*2.0;
  float a=smoothstep(1.0,0.2,d);
  gl_FragColor=vec4(vColor,a*0.85);
}
`;

const DISC_VERTEX = /* glsl */ `
varying vec2 vRing;
varying vec3 vWorld;
void main(){
  vRing=position.xz;
  vec4 w=modelMatrix*vec4(position,1.0);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;
const DISC_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vRing;
varying vec3 vWorld;
${SHADOW}
void main(){
  float r=length(vRing);
  float bands=0.55+0.25*sin(r*31.0)+0.2*sin(r*77.0+2.0);
  float gap=1.0-0.92*exp(-pow((r-1.93)*22.0,2.0));
  float a=bands*gap*smoothstep(1.42,1.5,r)*smoothstep(2.4,2.15,r)*0.42;
  vec3 c=mix(vec3(0.62,0.34,0.32),vec3(0.98,0.80,0.68),bands);
  gl_FragColor=vec4(c*(0.04+0.96*sunlight(vWorld)),a);
}
`;

function buildParticles(count: number): THREE.BufferGeometry {
  const random = createRandom(7);
  const rings = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    let r = 1.45 + random() * 1.0;
    if (Math.abs(r - 1.93) < 0.035) r += 0.08;
    rings.set([r, random() * Math.PI * 2, 0.5 + random() * random() * 1.3], i * 3);
    positions[i * 3 + 1] = (random() - 0.5) * 0.012;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  g.setAttribute("aRing", new THREE.BufferAttribute(rings, 3));
  return g;
}

interface RingsProps {
  index: number;
  radius: number;
  compact: boolean;
  reducedMotion: boolean;
}

export function Rings({ index, radius, compact, reducedMotion }: RingsProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const assets = useMemo(() => {
    const shadow = { uCenter: { value: worldPositions[index] }, uRadius: { value: radius } };
    const disc = new THREE.RingGeometry(1.4, 2.42, 160, 1);
    disc.rotateX(-Math.PI / 2);
    return {
      particles: buildParticles(compact ? 11000 : 30000),
      disc,
      particleMaterial: new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: { ...shadow, uTime: { value: 4 }, uScale: { value: 1 } },
        transparent: true,
        depthWrite: false,
      }),
      discMaterial: new THREE.ShaderMaterial({
        vertexShader: DISC_VERTEX,
        fragmentShader: DISC_FRAGMENT,
        uniforms: shadow,
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
      }),
    };
  }, [compact, index, radius]);

  useEffect(() => () => Object.values(assets).forEach((a) => a.dispose()), [assets]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const u = (pointsRef.current.material as THREE.ShaderMaterial).uniforms;
    if (!reducedMotion) u.uTime.value += Math.min(delta, 0.05);
    u.uScale.value = state.size.height * state.gl.getPixelRatio() * 0.028;
  });

  return (
    <group scale={radius}>
      <mesh geometry={assets.disc} material={assets.discMaterial} renderOrder={2} />
      <points ref={pointsRef} geometry={assets.particles} material={assets.particleMaterial} renderOrder={3} frustumCulled={false} />
    </group>
  );
}
