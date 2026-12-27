import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { worlds } from "../worlds";
import type { PlanetMaps } from "./bake";
import { heroScale, worldPositions, type Flight } from "./flight";
import { DITHER, NOISE } from "./glsl";

const SURFACE_VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vObject;
varying vec3 vWorld;
void main(){
  vUv=uv;
  vObject=normalize(position);
  vec4 w=modelMatrix*vec4(position,1.0);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;

const SURFACE_FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
varying vec3 vObject;
varying vec3 vWorld;
uniform sampler2D uAlbedo;
uniform sampler2D uDetail;
uniform mat3 uRotation;
uniform vec3 uCenter;
uniform float uRadius;
uniform vec3 uAtmosphere;
uniform float uStrength;
uniform float uBump;
uniform float uTime;
uniform int uSurface;
uniform vec3 uRingNormal;
${NOISE}
${DITHER}

void main(){
  vec4 albedo=texture2D(uAlbedo,vUv);
  vec4 detail=texture2D(uDetail,vUv);
  vec3 color=albedo.rgb*albedo.rgb;
  float glow=albedo.a;

  vec3 p=normalize(vObject);
  vec3 toCamera=cameraPosition-vWorld;
  float distanceToCamera=length(toCamera);
  vec3 V=toCamera/distanceToCamera;
  vec3 L=normalize(-uCenter);
  vec3 G=normalize(vWorld-uCenter);

  // Fine grain the baked map is too coarse to hold, only when close.
  float closeUp=smoothstep(4.0,0.6,distanceToCamera/uRadius);
  vec2 slope=(detail.rg-0.5)*uBump;
  if(closeUp>0.0&&uBump>0.0){
    float n=fbm(p*38.0,5);
    slope+=closeUp*0.42*vec2(n,fbm(p*38.0+31.0,5));
    color*=1.0+0.4*closeUp*n;
  }
  slope*=1.0-detail.b*0.85*float(uSurface==0);
  vec3 east=normalize(vec3(p.z,0.0,-p.x)+vec3(1e-6,0.0,0.0));
  vec3 north=cross(p,east);
  vec3 N=normalize(uRotation*(p+east*slope.x+north*slope.y));

  float facing=dot(G,L);
  float day=smoothstep(-0.16,0.22,facing);
  float light=max(dot(N,L),0.0)*day;

  if(uSurface==0){
    float drift=uTime*0.0016;
    float cloud=texture2D(uDetail,vUv+vec2(drift,0.0)).a;
    float shade=texture2D(uDetail,vUv+vec2(drift+0.004,0.002)).a;
    color*=1.0-0.45*shade;
    color=mix(color,vec3(0.92,0.95,1.0),cloud*0.9);
    light=mix(light,max(facing,0.0),cloud*0.8);
    glow*=1.0-0.8*cloud;
    detail.b*=1.0-cloud;
  }

  // Shadow the rings cast on their planet.
  if(uSurface==2){
    float d=dot(L,uRingNormal);
    float t=-dot(vWorld-uCenter,uRingNormal)/d;
    if(t>0.0){
      float r=length(vWorld-uCenter+L*t)/uRadius;
      float ring=smoothstep(1.42,1.5,r)*smoothstep(2.35,2.2,r)*(1.0-0.8*exp(-pow((r-1.93)*22.0,2.0)));
      light*=1.0-0.62*ring;
    }
  }

  vec3 sunset=mix(vec3(1.0,0.46,0.22),vec3(1.0,0.96,0.90),smoothstep(0.0,0.34,facing));
  vec3 lit=color*(light*2.5*sunset+0.006);

  vec3 H=normalize(L+V);
  float spec=pow(max(dot(N,H),0.0),70.0)*detail.b*day;
  lit+=spec*vec3(1.0,0.82,0.62)*1.1;

  if(uSurface==0){
    float night=smoothstep(0.10,-0.14,facing);
    lit+=glow*night*vec3(1.0,0.60,0.26)*1.5;
  } else if(uSurface==5){
    float pulse=0.82+0.18*sin(uTime*0.6+8.0*snoise(p*1.6));
    lit+=(vec3(1.0,0.20,0.03)*glow*2.4+vec3(1.0,0.72,0.28)*pow(glow,4.0)*2.6)*pulse;
  }

  // Seen from the ground everything is at a grazing angle, so the haze has to thin out.
  float haze=uStrength*(1.0-0.62*smoothstep(2.0,0.4,distanceToCamera/uRadius));
  float rim=1.0-max(dot(G,V),0.0);
  float air=smoothstep(-0.32,0.40,facing);
  vec3 airColor=mix(uAtmosphere*vec3(1.35,0.62,0.45),uAtmosphere,smoothstep(-0.12,0.32,facing));
  lit=mix(lit,airColor*air*1.25,clamp(pow(rim,3.2)*haze*0.85,0.0,1.0));
  lit+=airColor*air*pow(rim,1.6)*0.10*haze;

  vec3 mapped=1.0-exp(-lit*1.25);
  gl_FragColor=vec4(pow(mapped,vec3(1.0/2.2))+dither(gl_FragCoord.xy),1.0);
}
`;

const AIR_VERTEX = /* glsl */ `
varying vec3 vWorld;
void main(){
  vec4 w=modelMatrix*vec4(position,1.0);
  vWorld=w.xyz;
  gl_Position=projectionMatrix*viewMatrix*w;
}
`;

// Brightness depends on how close the view ray passes to the planet's edge.
const AIR_FRAGMENT = /* glsl */ `
precision highp float;
varying vec3 vWorld;
uniform vec3 uCenter;
uniform float uRadius;
uniform vec3 uAtmosphere;
uniform float uStrength;
${DITHER}
void main(){
  vec3 ray=normalize(vWorld-cameraPosition);
  vec3 toCenter=uCenter-cameraPosition;
  vec3 nearest=cameraPosition+ray*dot(toCenter,ray);
  vec3 away=nearest-uCenter;
  float b=length(away)/uRadius;
  float density=exp(-max(b-1.0,0.0)*17.0)*smoothstep(1.2,1.1,b);
  float sun=dot(away/(b*uRadius),normalize(-uCenter));
  float lit=smoothstep(-0.42,0.55,sun);
  vec3 c=mix(uAtmosphere*vec3(1.35,0.60,0.42),uAtmosphere,smoothstep(-0.15,0.35,sun));
  gl_FragColor=vec4(c*density*lit*uStrength*0.95+dither(gl_FragCoord.xy),1.0);
}
`;

interface PlanetProps {
  index: number;
  maps: PlanetMaps;
  flightRef: RefObject<Flight>;
  reducedMotion: boolean;
  children?: React.ReactNode;
}

const BUMP = [1.1, 0.25, 0, 1.7, 1.1, 1.8];

export function Planet({ index, maps, flightRef, reducedMotion, children }: PlanetProps) {
  const world = worlds[index];
  const center = worldPositions[index];
  const groupRef = useRef<THREE.Group>(null);
  const surfaceRef = useRef<THREE.Mesh>(null);

  const { surface, air } = useMemo(() => {
    const shared = {
      uCenter: { value: center },
      uRadius: { value: world.radius },
      uAtmosphere: { value: new THREE.Vector3(...world.atmosphere) },
      uStrength: { value: world.atmosphereStrength },
    };
    const ringNormal = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(world.tilt, 0, world.tilt * 0.5));
    return {
      surface: new THREE.ShaderMaterial({
        vertexShader: SURFACE_VERTEX,
        fragmentShader: SURFACE_FRAGMENT,
        uniforms: {
          ...shared,
          uAlbedo: { value: maps.albedo.texture },
          uDetail: { value: maps.detail.texture },
          uRotation: { value: new THREE.Matrix3() },
          uBump: { value: BUMP[world.surface] },
          uSurface: { value: world.surface },
          uTime: { value: 0 },
          uRingNormal: { value: ringNormal },
        },
      }),
      air: new THREE.ShaderMaterial({
        vertexShader: AIR_VERTEX,
        fragmentShader: AIR_FRAGMENT,
        uniforms: shared,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    };
  }, [center, maps, world]);

  useEffect(
    () => () => {
      surface.dispose();
      air.dispose();
    },
    [surface, air]
  );

  useFrame((state, delta) => {
    const mesh = surfaceRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.05);
    const flight = flightRef.current;
    if (!reducedMotion) mesh.rotation.y += world.spin * dt;
    mesh.rotation.y += flight.dragSpin[index];
    flight.dragSpin[index] = 0;
    // A flick keeps turning and slows down.
    mesh.rotation.y += flight.dragVelocity[index] * dt;
    flight.dragVelocity[index] *= Math.exp(-1.8 * dt);

    const scale = heroScale(index, flight.shown);
    groupRef.current?.scale.setScalar(scale);
    mesh.updateWorldMatrix(true, false);
    const uniforms = (mesh.material as THREE.ShaderMaterial).uniforms;
    uniforms.uRotation.value.getNormalMatrix(mesh.matrixWorld);
    uniforms.uRadius.value = world.radius * scale;
    uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
  });

  return (
    <group ref={groupRef} position={center}>
      <group rotation={[world.tilt, 0, world.tilt * 0.5]}>
        <mesh ref={surfaceRef} material={surface} scale={world.radius} rotation={[0, index * 1.3 + 0.6, 0]}>
          <sphereGeometry args={[1, 128, 80]} />
        </mesh>
        {children}
      </group>
      <mesh material={air} scale={world.radius * 1.22}>
        <sphereGeometry args={[1, 64, 40]} />
      </mesh>
    </group>
  );
}
