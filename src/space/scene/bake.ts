import * as THREE from "three";
import { DITHER, NOISE } from "./glsl";

/**
 * Planet surfaces are too expensive to evaluate every frame, so each one is
 * painted once on the GPU into two maps: albedo + glow, and normal + gloss + cloud.
 */
const FRAGMENT = /* glsl */ `
precision highp float;
varying vec2 vUv;
${NOISE}
${DITHER}

// Bowl with a raised rim, one per noise cell.
float craters(vec3 p,float density){
  vec3 id=floor(p),f=fract(p);
  float h=0.0;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){
    vec3 g=vec3(float(x),float(y),float(z));
    vec3 r=hash33(id+g);
    if(r.x>density)continue;
    float size=0.22+0.28*r.y;
    float d=length(g+0.2+0.6*r.zxy-f)/size;
    h+=(smoothstep(0.0,1.0,d)-1.0)*0.8*step(d,1.0)+0.55*exp(-pow((d-1.0)*5.0,2.0));
  }
  return h;
}

float oceanLand(vec3 p){
  vec3 q=p+0.35*vec3(fbm(p*1.6,4),fbm(p*1.6+9.0,4),fbm(p*1.6+21.0,4));
  return fbm(q*1.25+4.2,7)+0.05;
}
float cloudCover(vec3 p){
  vec3 q=p*vec3(1.6,3.0,1.6);
  vec3 w=vec3(fbm(q+3.1,4),fbm(q+14.2,4),fbm(q+8.8,4));
  return smoothstep(0.02,0.6,fbm(q+w*1.5,6)+0.1);
}
vec3 bandWarp(vec3 p){
  return p+0.10*vec3(fbm(p*vec3(3.0,9.0,3.0),5),0.55*fbm(p*vec3(2.5,8.0,2.5)+7.0,5),fbm(p*vec3(3.0,9.0,3.0)+15.0,5));
}
float lavaCracks(vec3 p){
  vec3 q=p+0.18*vec3(fbm(p*2.6,4),fbm(p*2.6+5.0,4),fbm(p*2.6+11.0,4));
  return 1.0-min(abs(snoise(q*2.1)),abs(snoise(q*4.4+8.0))*1.6);
}
float iceCracks(vec3 p){
  vec3 q=p+0.12*vec3(fbm(p*2.0,4),fbm(p*2.0+5.0,4),fbm(p*2.0+11.0,4));
  float a=1.0-abs(snoise(q*vec3(1.3,2.2,1.3)));
  float b=1.0-abs(snoise(q*vec3(3.4,2.4,3.4)+12.0));
  float c=1.0-abs(snoise(q*7.0+4.0));
  return max(pow(a,26.0),max(0.75*pow(b,20.0),0.4*pow(c,14.0)));
}

float height(vec3 p){
  if(SURFACE==0){ float h=oceanLand(p); return h>0.0 ? h*0.9+0.12*ridged(p*6.0,5)*smoothstep(0.0,0.2,h) : 0.0; }
  if(SURFACE==1) return 0.05*fbm(p*vec3(2.0,5.0,2.0),4);
  if(SURFACE==2) return 0.0;
  if(SURFACE==3) return 0.55*fbm(p*2.2,7)+0.5*ridged(p*1.7+3.0,6)-0.28*pow(1.0-abs(snoise(p*vec3(0.9,2.4,0.9)+2.0)),12.0)+0.13*craters(p*3.4,0.5)+0.06*craters(p*8.0,0.55);
  if(SURFACE==4) return 0.12*fbm(p*4.0,6)-0.22*iceCracks(p)+0.05*craters(p*5.0,0.2);
  float c=lavaCracks(p);
  return 0.5*ridged(p*2.8,6)+0.2*fbm(p*8.0,5)-0.5*smoothstep(0.86,1.0,c);
}

void surface(vec3 p,out vec3 color,out float glow,out float gloss,out float cloud){
  glow=0.0; gloss=0.0; cloud=0.0;
  float lat=abs(p.y);
  if(SURFACE==0){
    float h=oceanLand(p);
    float n=fbm(p*9.0,5);
    vec3 sea=mix(vec3(0.004,0.022,0.06),vec3(0.012,0.12,0.19),smoothstep(-0.45,0.0,h));
    sea=mix(sea,vec3(0.05,0.30,0.32),smoothstep(-0.05,0.0,h));
    vec3 land=mix(vec3(0.045,0.095,0.035),vec3(0.24,0.17,0.085),smoothstep(-0.25,0.35,n+0.8*(0.42-lat)));
    land=mix(land,vec3(0.36,0.30,0.22),smoothstep(0.22,0.5,h));
    float isLand=smoothstep(0.0,0.012,h);
    color=mix(sea,land,isLand);
    float ice=smoothstep(0.80,0.88,lat+0.10*n);
    color=mix(color,vec3(0.78,0.86,0.92),ice);
    gloss=(1.0-isLand)*(1.0-ice);
    // Cities cluster on the coast and thin out inland.
    float coast=isLand*smoothstep(0.34,0.0,h)*(1.0-ice);
    float region=smoothstep(-0.05,0.45,fbm(p*3.4+30.0,4));
    vec3 cell=hash33(floor(p*120.0));
    float dots=step(0.70,cell.x)*cell.y;
    float web=pow(1.0-abs(snoise(p*13.0)),9.0)*0.55;
    glow=coast*region*(dots*1.2+web+0.12);
    cloud=cloudCover(p);
  } else if(SURFACE==1){
    vec3 q=p*vec3(1.1,3.2,1.1);
    q.x+=0.9*lat; 
    vec3 w=vec3(fbm(q+2.0,4),fbm(q+7.7,4),fbm(q+13.0,4));
    float a=fbm(q+1.6*w,6);
    float b=fbm(q*2.0+2.2*w+5.0,5);
    color=mix(vec3(0.62,0.33,0.16),vec3(0.95,0.72,0.44),smoothstep(-0.45,0.45,a));
    color=mix(color,vec3(1.0,0.90,0.74),smoothstep(0.05,0.5,b)*0.75);
    color=mix(color,vec3(0.48,0.20,0.17),smoothstep(0.1,0.6,-b)*0.5);
  } else if(SURFACE==2){
    vec3 q=bandWarp(p);
    float y=q.y;
    float a=sin(y*21.0+1.3*sin(y*7.0))*0.5+0.5;
    float fine=fbm(vec3(q.x*1.4,y*26.0,q.z*1.4),5);
    float streak=fbm(vec3(q.x*3.0,y*60.0,q.z*3.0)+4.0,4);
    color=mix(vec3(0.30,0.085,0.12),vec3(0.86,0.58,0.46),smoothstep(0.2,0.8,a+0.35*fine));
    color=mix(color,vec3(0.98,0.88,0.76),smoothstep(0.62,1.0,a+0.4*fine)*0.85);
    color=mix(color,vec3(0.16,0.07,0.17),smoothstep(0.55,0.98,lat+0.08*fine));
    color*=1.0+0.35*streak;
    // One long-lived storm.
    vec3 c=normalize(vec3(0.62,-0.36,0.70));
    vec3 d=q-c; d.y*=2.1;
    float s=length(d);
    float swirl=sin(s*46.0+3.0*atan(d.y,d.x)+6.0*fine);
    vec3 storm=mix(vec3(0.62,0.15,0.09),vec3(1.0,0.76,0.58),0.5+0.5*swirl);
    color=mix(color,storm,smoothstep(0.27,0.17,s));
    color=mix(color,vec3(1.0,0.92,0.82),0.7*exp(-pow((s-0.27)*30.0,2.0)));
  } else if(SURFACE==3){
    float h=height(p);
    float n=fbm(p*6.0+11.0,6);
    color=mix(vec3(0.17,0.050,0.026),vec3(0.52,0.20,0.085),smoothstep(-0.2,0.6,h+0.3*n));
    color=mix(color,vec3(0.78,0.43,0.22),smoothstep(0.35,0.95,h+0.35*n));
    color=mix(color,vec3(0.075,0.030,0.026),smoothstep(0.10,0.42,fbm(p*1.3+40.0,5))*0.75);
    color=mix(color,vec3(0.86,0.80,0.76),smoothstep(0.90,0.94,lat+0.05*n));
  } else if(SURFACE==4){
    float n=fbm(p*3.0,6);
    float c=iceCracks(p);
    color=mix(vec3(0.42,0.60,0.72),vec3(0.86,0.93,0.97),smoothstep(-0.4,0.35,n));
    color=mix(color,vec3(0.16,0.34,0.48),smoothstep(0.1,0.6,fbm(p*1.5+20.0,5))*0.6);
    color=mix(color,vec3(0.30,0.13,0.09),c*0.72);
    gloss=0.35*(1.0-c);
  } else {
    float c=lavaCracks(p);
    float region=smoothstep(-0.35,0.35,fbm(p*1.7+6.0,4));
    float r=ridged(p*2.8,6);
    color=mix(vec3(0.018,0.015,0.016),vec3(0.115,0.085,0.078),r);
    glow=pow(smoothstep(0.84,1.0,c),2.0)*region+0.35*pow(smoothstep(0.60,1.0,c),3.0)*region;
    glow+=0.6*smoothstep(0.42,0.62,fbm(p*2.4+50.0,5));
    glow=clamp(glow,0.0,1.0);
  }
}

vec3 sphere(vec2 uv){
  float phi=uv.x*6.28318530718, theta=(1.0-uv.y)*3.14159265359;
  return vec3(-cos(phi)*sin(theta),cos(theta),sin(phi)*sin(theta));
}

// The night sky: a band of unresolved stars cut by dust.
vec3 sky(vec3 p){
  vec3 axis=normalize(vec3(0.35,0.84,-0.42));
  float d=dot(p,axis);
  float band=exp(-d*d*13.0);
  float cloud=fbm(p*2.4+1.5*fbm(p*2.0+4.0,4),7);
  float dust=smoothstep(-0.05,0.5,ridged(p*2.2+7.0,6)-0.35-abs(d)*1.2);
  float core=pow(max(dot(p,normalize(vec3(-0.75,0.0,0.55))),0.0),3.0);
  vec3 c=mix(vec3(0.030,0.038,0.062),vec3(0.13,0.095,0.080),core)*band*(0.62+0.95*cloud)*0.26;
  c*=1.0-0.82*dust*band;
  c+=vec3(0.0016,0.0022,0.0045)*(1.0+fbm(p*1.3+30.0,4));
  return max(c,0.0);
}

void main(){
  vec3 p=sphere(vUv);
  if(SURFACE==6){ gl_FragColor=vec4(sqrt(sky(p))+dither(gl_FragCoord.xy),1.0); return; }
  vec3 color; float glow,gloss,cloud;
  surface(p,color,glow,gloss,cloud);
  if(PASS==0){ gl_FragColor=vec4(sqrt(clamp(color,0.0,1.0)),glow); return; }
  float e=0.0022;
  vec3 east=normalize(vec3(p.z,0.0,-p.x)+vec3(1e-6,0.0,0.0));
  vec3 north=cross(p,east);
  float h=height(p);
  vec2 slope=vec2(height(normalize(p+east*e))-h,height(normalize(p+north*e))-h)/e;
  slope=slope/(1.0+0.12*length(slope));
  gl_FragColor=vec4(0.5-0.5*slope*0.22,gloss,cloud);
}
`;

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }
`;

export const SKY_SURFACE = 6;

export interface PlanetMaps {
  albedo: THREE.WebGLRenderTarget;
  detail: THREE.WebGLRenderTarget;
}

function createTarget(width: number, anisotropy: number): THREE.WebGLRenderTarget {
  const target = new THREE.WebGLRenderTarget(width, width / 2, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping,
  });
  target.texture.anisotropy = anisotropy;
  return target;
}

export function createMaps(width: number, anisotropy: number): PlanetMaps {
  return { albedo: createTarget(width, anisotropy), detail: createTarget(width, anisotropy) };
}

export function createSkyTarget(width: number): THREE.WebGLRenderTarget {
  return createTarget(width, 1);
}

export interface PaintJob {
  target: THREE.WebGLRenderTarget;
  surface: number;
  pass: 0 | 1;
}

/**
 * Paints every map, then resolves. Each map gets its own small program and they
 * all compile in the background: one program holding every recipe can take some
 * graphics drivers a very long time to compile, with the page frozen meanwhile.
 */
export async function paintMaps(gl: THREE.WebGLRenderer, jobs: PaintJob[], signal: AbortSignal): Promise<void> {
  const geometry = new THREE.PlaneGeometry(2, 2);
  const camera = new THREE.Camera();
  try {
    await Promise.all(
      jobs.map(async ({ target, surface, pass }) => {
        const material = new THREE.ShaderMaterial({
          vertexShader: VERTEX,
          fragmentShader: FRAGMENT,
          defines: { SURFACE: surface, PASS: pass },
          depthTest: false,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.frustumCulled = false;
        const scene = new THREE.Scene();
        scene.add(mesh);
        try {
          await gl.compileAsync(scene, camera);
          if (signal.aborted) return;
          const previous = gl.getRenderTarget();
          gl.setRenderTarget(target);
          gl.render(scene, camera);
          gl.setRenderTarget(previous);
        } finally {
          material.dispose();
        }
      })
    );
  } finally {
    geometry.dispose();
  }
}
