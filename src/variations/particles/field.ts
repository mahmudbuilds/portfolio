import {
  AdditiveBlending, BufferAttribute, BufferGeometry, PerspectiveCamera, Points, Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from "three";
import { buildShapes, VOICE_SHAPE } from "./shapes";

const vertex = /* glsl */ `
  attribute vec3 next;
  attribute vec4 seed;
  uniform float uTime, uMix, uGather, uVoice, uSize;
  uniform vec3 uPointer;
  varying float vLight;

  void main() {
    // Particles leave at different moments, so a shape dissolves into the next.
    float k = smoothstep(seed.w * 0.45, 0.55 + seed.w * 0.45, uMix);
    vec3 p = mix(position, next, k);
    float loose = sin(k * 3.14159);
    p += (seed.xyz - 0.5) * loose * 1.5;
    p.y *= mix(1.0, 0.55 + 0.45 * sin(uTime * 2.4 + p.x * 7.0), uVoice);
    p += 0.012 * sin(uTime * 0.9 + seed.xyz * 40.0);
    p = mix((seed.xyz - 0.5) * 7.0, p, smoothstep(seed.w * 0.4, 0.6 + seed.w * 0.4, uGather));

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 away = world.xy - uPointer.xy;
    float near = exp(-dot(away, away) * 9.0) * uPointer.z;
    world.xy += normalize(away + 0.0001) * near * 0.34;
    world.z += near * 0.5;

    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * (0.6 + seed.x * 0.8) * (5.0 / -view.z);
    vLight = clamp(0.62 + world.z * 0.42, 0.16, 1.0) * (0.55 + 0.45 * seed.y) + near * 0.4;
  }
`;

const fragment = /* glsl */ `
  varying float vLight;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(vec3(1.0), smoothstep(0.5, 0.25, d) * vLight);
  }
`;

/** Runs one cloud of particles behind the page. It takes a new shape for each section. */
export function startField(canvas: HTMLCanvasElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = [...document.querySelectorAll<HTMLElement>("[data-shape]")];
  const count = window.innerWidth < 861 ? 7000 : 15000;
  const shapes = buildShapes(count);

  const renderer = new WebGLRenderer({ canvas, alpha: true, powerPreference: "high-performance" });
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 20);
  camera.position.z = 5;

  const geometry = new BufferGeometry();
  const from = new BufferAttribute(shapes[0].slice(), 3);
  const to = new BufferAttribute(shapes[1].slice(), 3);
  geometry.setAttribute("position", from);
  geometry.setAttribute("next", to);
  geometry.setAttribute("seed", new BufferAttribute(Float32Array.from({ length: count * 4 }, Math.random), 4));
  const uniforms = {
    uTime: { value: 0 },
    uMix: { value: 0 },
    uGather: { value: still ? 1 : 0 },
    uVoice: { value: 0 },
    uSize: { value: 1 },
    uPointer: { value: new Vector3(0, 0, 0) },
  };
  const material = new ShaderMaterial({
    vertexShader: vertex, fragmentShader: fragment, uniforms,
    transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending,
  });
  const cloud = new Points(geometry, material);
  cloud.frustumCulled = false;
  scene.add(cloud);

  let width = 0;
  let height = 0;
  let halfW = 1;
  let halfH = 1;
  let base = 0;
  let place = 0;
  let frameId = 0;
  let last = performance.now();
  const born = last;
  const pointer = { x: 0, y: 0, on: 0 };

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    halfH = Math.tan((35 * Math.PI) / 360) * 5;
    halfW = halfH * camera.aspect;
    const wide = width > 860;
    cloud.scale.setScalar(wide ? Math.min(halfW * 0.4, halfH * 0.66) : Math.min(halfW * 0.72, halfH * 0.4));
    cloud.position.set(wide ? halfW * 0.5 : 0, wide ? 0 : halfH * 0.42, 0);
    uniforms.uSize.value = (wide ? 2.3 : 2) * ratio;
    if (still) frame(performance.now());
  }

  /** Section under the middle of the screen, running past .5 between two sections. */
  function wanted() {
    const middle = window.innerHeight / 2;
    let i = sections.findIndex((s) => s.getBoundingClientRect().bottom > middle);
    if (i < 0) i = sections.length - 1;
    const box = sections[i].getBoundingClientRect();
    const reach = Math.min(box.height * 0.4, window.innerHeight * 0.32);
    const above = middle - box.top;
    const below = box.bottom - middle;
    if (below < reach && i < sections.length - 1) return i + 0.5 * (1 - below / reach);
    if (above < reach && i > 0) return i - 0.5 * (1 - above / reach);
    return i;
  }

  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const t = (now - born) / 1000;
    place += (wanted() - place) * (still ? 1 : Math.min(1, dt * 5));
    const i = Math.min(shapes.length - 2, Math.floor(place));
    if (i !== base) {
      base = i;
      (from.array as Float32Array).set(shapes[i]);
      (to.array as Float32Array).set(shapes[i + 1]);
      from.needsUpdate = to.needsUpdate = true;
    }
    uniforms.uMix.value = place - i;
    if (!still) {
      uniforms.uTime.value = t;
      uniforms.uGather.value = Math.min(1, t / 2.4);
      uniforms.uVoice.value = Math.max(0, 1 - Math.abs(place - VOICE_SHAPE) * 2);
      const p = uniforms.uPointer.value;
      p.x += (pointer.x * halfW - p.x) * Math.min(1, dt * 9);
      p.y += (pointer.y * halfH - p.y) * Math.min(1, dt * 9);
      p.z += (pointer.on - p.z) * Math.min(1, dt * 4);
      cloud.rotation.y = Math.sin(t * 0.35) * 0.42 + pointer.x * 0.16;
      cloud.rotation.x = Math.sin(t * 0.27) * 0.12 - pointer.y * 0.12;
    }
    renderer.render(scene, camera);
    if (!still) frameId = requestAnimationFrame(frame);
  }

  const onMove = (e: PointerEvent) => {
    pointer.x = (e.clientX / width) * 2 - 1;
    pointer.y = 1 - (e.clientY / height) * 2;
    pointer.on = 1;
  };
  const onLeave = () => {
    pointer.on = 0;
  };
  const onScroll = () => frame(performance.now());

  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  if (still) window.addEventListener("scroll", onScroll, { passive: true });
  else {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onLeave);
    window.addEventListener("pointercancel", onLeave);
    document.documentElement.addEventListener("pointerleave", onLeave);
    frameId = requestAnimationFrame(frame);
  }

  return () => {
    cancelAnimationFrame(frameId);
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onLeave);
    window.removeEventListener("pointercancel", onLeave);
    document.documentElement.removeEventListener("pointerleave", onLeave);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
