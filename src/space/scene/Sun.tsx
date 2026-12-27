import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SUN_RADIUS } from "./flight";
import { DITHER, NOISE } from "./glsl";

const VERTEX = /* glsl */ `
varying vec3 vObject;
varying vec3 vWorld;
void main(){
  vObject=normalize(position);
  vec4 w=modelMatrix*vec4(position,1.0);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;
varying vec3 vObject;
varying vec3 vWorld;
uniform float uTime;
${NOISE}
void main(){
  vec3 p=normalize(vObject);
  float t=uTime*0.05;
  vec3 q=p*3.0+0.35*vec3(snoise(p*3.0+t),snoise(p*3.0+9.0-t),snoise(p*3.0+21.0+t));
  float cells=0.5+0.5*fbm(q*4.5+t,5)+0.25*(ridged(q*5.0-t,3)-0.5);
  float spots=smoothstep(0.42,0.75,snoise(p*2.2+vec3(3.0,0.0,t*0.3)));
  float facing=max(dot(normalize(cameraPosition-vWorld),normalize(vWorld)),0.0);
  vec3 c=mix(vec3(1.0,0.42,0.10),vec3(1.0,0.86,0.58),smoothstep(0.15,0.85,cells+0.35*facing));
  c=mix(c,vec3(1.0,0.97,0.88),smoothstep(0.6,0.95,cells)*0.7);
  c*=1.0-0.32*spots;
  c=mix(vec3(1.0,0.46,0.14),c,smoothstep(0.0,0.6,facing));
  gl_FragColor=vec4(min(c*1.12,1.0),1.0);
}
`;

const CORONA_VERTEX = /* glsl */ `
varying vec2 vPlane;
uniform float uSize;
void main(){
  vPlane=position.xy*2.0;
  vec4 center=modelViewMatrix*vec4(0.0,0.0,0.0,1.0);
  center.xy+=position.xy*uSize;
  gl_Position=projectionMatrix*center;
}
`;

const CORONA_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vPlane;
uniform float uTime;
uniform float uEdge;
${NOISE}
${DITHER}
void main(){
  float r=length(vPlane);
  if(r>1.0)discard;
  vec2 dir=vPlane/max(r,1e-4);
  float d=max(r-uEdge*0.96,0.0)/(1.0-uEdge);
  float rays=0.72+0.28*snoise(vec3(dir*2.6,uTime*0.05-d*1.2))+0.16*snoise(vec3(dir*8.0,uTime*0.07));
  float glow=exp(-d*15.0)*0.85+exp(-d*5.5)*0.24*rays+exp(-d*2.2)*0.055;
  glow*=smoothstep(1.0,0.55,r);
  vec3 c=mix(vec3(1.0,0.50,0.20),vec3(1.0,0.86,0.66),exp(-d*9.0));
  gl_FragColor=vec4(c*glow+dither(gl_FragCoord.xy),1.0);
}
`;

const CORONA_SCALE = 9;

export function Sun({ reducedMotion }: { reducedMotion: boolean }) {
  const { body, corona } = useMemo(
    () => ({
      body: new THREE.ShaderMaterial({
        vertexShader: VERTEX,
        fragmentShader: FRAGMENT,
        uniforms: { uTime: { value: 0 } },
      }),
      corona: new THREE.ShaderMaterial({
        vertexShader: CORONA_VERTEX,
        fragmentShader: CORONA_FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: SUN_RADIUS * 2 * CORONA_SCALE },
          uEdge: { value: 1 / CORONA_SCALE },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    }),
    []
  );

  const materials = useRef<THREE.ShaderMaterial[]>([]);
  useEffect(() => {
    materials.current = [body, corona];
    return () => {
      body.dispose();
      corona.dispose();
    };
  }, [body, corona]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    for (const m of materials.current) m.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <group>
      <mesh material={body} scale={SUN_RADIUS}>
        <sphereGeometry args={[1, 96, 64]} />
      </mesh>
      <mesh material={corona} frustumCulled={false} renderOrder={1}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      {/* No falloff: outer planets should be as readable as inner ones. */}
      <pointLight decay={0} intensity={3.4} color="#fff0dc" />
    </group>
  );
}
