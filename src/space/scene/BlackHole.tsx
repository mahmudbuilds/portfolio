import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BLACK_HOLE_POSITION } from "./flight";
import { DITHER, NOISE } from "./glsl";

const VERTEX = /* glsl */ `
varying vec3 vWorld;
uniform vec3 uCenter;
uniform float uExtent;
void main(){
  vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vWorld=uCenter+(right*position.x+up*position.y)*2.0*uExtent;
  gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.0);
}
`;

// Bends each view ray around a Schwarzschild mass (horizon radius 1) and picks up
// the accretion disc wherever the ray crosses its plane.
const FRAGMENT = /* glsl */ `
precision highp float;
varying vec3 vWorld;
uniform vec3 uCenter;
uniform float uExtent;
uniform float uTime;
uniform mat3 uTilt;
uniform sampler2D uSky;
${NOISE}
${DITHER}
const float INNER=2.7;
const float OUTER=9.0;

vec4 disc(vec3 p,vec3 dir){
  float r=length(p.xz);
  if(r<INNER||r>OUTER)return vec4(0.0);
  float x=(r-INNER)/(OUTER-INNER);
  float spin=uTime*1.5/pow(r,1.5);
  float a=atan(p.z,p.x)+spin;
  vec2 c=vec2(cos(a),sin(a));
  float n=0.5+0.5*snoise(vec3(c*1.7,r*2.6));
  n=0.62*n+0.38*(0.5+0.5*snoise(vec3(c*4.0+7.0,r*6.5)));
  float density=smoothstep(0.0,0.06,x)*pow(1.0-x,1.7)*(0.25+1.15*n*n);
  // The side turning towards us is brighter.
  vec3 v=normalize(vec3(p.z,0.0,-p.x));
  float beam=pow(1.0/(1.0+0.52*dot(v,dir)/sqrt(r*0.42)),3.0);
  vec3 hot=mix(vec3(1.0,0.93,0.82),vec3(1.0,0.52,0.20),smoothstep(0.0,0.34,x));
  hot=mix(hot,vec3(0.62,0.13,0.04),smoothstep(0.25,0.95,x));
  return vec4(hot*density*beam*2.6,clamp(density*1.25,0.0,0.95));
}

void main(){
  vec3 dir=normalize(vWorld-cameraPosition);
  vec3 start=cameraPosition-uCenter;
  float along=dot(start,dir);
  float b=length(start-dir*along);
  if(b>uExtent)discard;
  float enter=-along-sqrt(uExtent*uExtent-b*b);
  vec3 p=uTilt*(start+dir*max(enter,0.0));
  vec3 v=uTilt*dir;
  vec3 h=cross(p,v);
  float h2=dot(h,h);
  vec3 color=vec3(0.0);
  float through=1.0;
  bool fell=false;
  for(int i=0;i<STEPS;i++){
    float r=length(p);
    if(r<1.0){fell=true;break;}
    if(r>uExtent*1.02&&dot(p,v)>0.0)break;
    float dt=clamp(r*mix(0.05,0.13,smoothstep(1.4,4.0,r)),0.03,1.6);
    v+=-1.5*h2*p/pow(r,5.0)*dt;
    vec3 next=p+v*dt;
    if(p.y*next.y<0.0){
      vec3 hit=mix(p,next,p.y/(p.y-next.y));
      vec4 d=disc(hit,normalize(v));
      color+=d.rgb*through;
      through*=1.0-d.a;
    }
    p=next;
  }
  float edge=smoothstep(uExtent,uExtent*0.62,b);
  if(!fell){
    vec3 w=normalize(v*uTilt);
    vec2 uv=vec2(fract(atan(w.z,-w.x)/6.28318530718),1.0-acos(clamp(w.y,-1.0,1.0))/3.14159265359);
    vec3 s=texture2D(uSky,uv).rgb;
    vec3 cell=floor(w*150.0);
    vec3 rnd=hash33(cell);
    vec3 star=(cell+0.25+0.5*rnd)/150.0;
    float spark=step(0.985,rnd.x)*smoothstep(0.0016,0.0,length(w-star));
    color+=(s*s+spark*0.6)*through;
  }
  color=1.0-exp(-color*1.35);
  float alpha=max(edge,clamp(1.0-through,0.0,1.0)*smoothstep(uExtent,uExtent*0.92,b));
  gl_FragColor=vec4(pow(color,vec3(1.0/2.2))+dither(gl_FragCoord.xy),alpha);
}
`;

interface BlackHoleProps {
  sky: THREE.Texture;
  compact: boolean;
  reducedMotion: boolean;
}

export function BlackHole({ sky, compact, reducedMotion }: BlackHoleProps) {
  const ref = useRef<THREE.Mesh>(null);
  const material = useMemo(() => {
    const tilt = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.04, 0, 0.24));
    return new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      defines: { STEPS: compact ? 110 : 170 },
      uniforms: {
        uCenter: { value: BLACK_HOLE_POSITION },
        uExtent: { value: 15 },
        uTime: { value: 40 },
        uTilt: { value: new THREE.Matrix3().setFromMatrix4(tilt) },
        uSky: { value: sky },
      },
      transparent: true,
      depthWrite: false,
    });
  }, [compact, sky]);
  useEffect(() => () => material.dispose(), [material]);

  useFrame((state, delta) => {
    const mesh = ref.current;
    if (!mesh) return;
    // Costly per pixel, so it only exists once the camera is on its way there.
    mesh.visible = state.camera.position.distanceTo(BLACK_HOLE_POSITION) < 75;
    if (!reducedMotion) (mesh.material as THREE.ShaderMaterial).uniforms.uTime.value += Math.min(delta, 0.05);
  });

  return (
    <mesh ref={ref} material={material} frustumCulled={false} renderOrder={-5}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}
