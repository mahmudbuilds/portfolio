import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { DotDisplay } from "./display";
import { KEYS, type KeyId } from "./keys";
import { drawLegend } from "./legends";

const BONE = "#c9c4b8";
const INK = "#232425";
const CLARET = "#54121d";
const CASE_W = 4.62;
const CASE_D = 3.5;
const CASE_H = 0.46;

/** Points around a rounded square of half-width s, evenly spread by corner. */
function ring(s: number, radius: number, perCorner: number) {
  const points: [number, number][] = [];
  const c = s - radius;
  const corners = [[c, c], [-c, c], [-c, -c], [c, -c]];
  corners.forEach(([x, z], i) => {
    for (let j = 0; j <= perCorner; j++) {
      const a = (i + j / perCorner) * (Math.PI / 2);
      points.push([x + Math.cos(a) * radius, z + Math.sin(a) * radius]);
    }
  });
  return points;
}

/** A keycap: sloped sides, soft shoulders and a slightly dished top. */
function keycapGeometry() {
  const per = 8;
  const count = (per + 1) * 4;
  const layers: { s: number; r: number; y: number }[] = [
    { s: 0.455, r: 0.075, y: 0 },
    { s: 0.452, r: 0.078, y: 0.05 },
    { s: 0.395, r: 0.1, y: 0.36 },
    { s: 0.386, r: 0.1, y: 0.392 },
    { s: 0.37, r: 0.098, y: 0.412 },
    { s: 0.348, r: 0.094, y: 0.42 },
  ];
  for (let i = 1; i <= 7; i++) {
    const k = 1 - i / 7;
    layers.push({ s: Math.max(0.002, 0.348 * k), r: Math.max(0.0005, 0.094 * k), y: 0.42 - 0.034 * (1 - k * k) });
  }
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (const layer of layers) {
    for (const [x, z] of ring(layer.s, layer.r, per)) {
      position.push(x, layer.y, z);
      uv.push(x / 0.8 + 0.5, 0.5 - z / 0.8);
    }
  }
  for (let l = 0; l < layers.length - 1; l++) {
    for (let i = 0; i < count; i++) {
      const a = l * count + i;
      const b = l * count + ((i + 1) % count);
      index.push(a, a + count, b, b, a + count, b + count);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

function slab(w: number, d: number, h: number, radius: number, bevel: number) {
  const x = w / 2 - bevel;
  const y = d / 2 - bevel;
  const r = radius;
  const shape = new THREE.Shape();
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: h - bevel * 2,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 5,
    curveSegments: 14,
  });
  geometry.translate(0, 0, bevel);
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

export interface PadScene {
  select: (id: KeyId | null) => void;
  dispose: () => void;
}

interface Options {
  onPress: (id: KeyId) => void;
  onTurn: (step: 1 | -1) => void;
}

export function createPad(host: HTMLElement, { onPress, onTurn }: Options): PadScene {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = pmrem.fromScene(new RoomEnvironment(), 0.05);
  scene.environment = room.texture;
  scene.environmentIntensity = 0.42;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);

  const sun = new THREE.DirectionalLight("#fff3e2", 2.5);
  sun.position.set(-4.2, 7, 1.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 18 });
  const rim = new THREE.DirectionalLight("#c9d6e6", 1.1);
  rim.position.set(5, 2.4, -5);
  scene.add(sun, rim);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.5 }));
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const pad = new THREE.Group();
  scene.add(pad);
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0, parent: THREE.Object3D = pad) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const metal = new THREE.MeshStandardMaterial({ color: "#54575a", metalness: 0.85, roughness: 0.42 });
  const dark = new THREE.MeshStandardMaterial({ color: "#101112", metalness: 0.2, roughness: 0.75 });
  add(slab(CASE_W, CASE_D, CASE_H, 0.24, 0.05), metal, 0, 0.05);
  add(slab(CASE_W - 0.3, CASE_D - 0.3, 0.06, 0.2, 0.01), dark);
  // The well the keys sit in
  add(slab(4.14, 2.12, 0.02, 0.1, 0.006), dark, 0, CASE_H + 0.045, 0.52);

  const keyZ = (i: number) => (i < 4 ? 0.02 : 1.02);
  const keyX = (i: number) => (i % 4) - 1.5;
  const REST = CASE_H + 0.13;
  const capShape = keycapGeometry();
  const caps = KEYS.map((key, i) => {
    const colours = key.id === "mail" ? [CLARET, "#f0e9e0"] : key.id === "me" ? ["#3a3c3e", BONE] : [BONE, INK];
    const map = new THREE.CanvasTexture(drawLegend(key.id, i, colours[0], colours[1]));
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const mesh = add(capShape, new THREE.MeshStandardMaterial({ map, roughness: 0.62 }), keyX(i), REST, keyZ(i));
    mesh.userData.id = key.id;
    return { mesh, id: key.id, y: 0, v: 0, held: false };
  });

  // Screen
  const display = new DotDisplay();
  const screenMap = new THREE.CanvasTexture(display.canvas);
  screenMap.colorSpace = THREE.SRGBColorSpace;
  screenMap.anisotropy = 8;
  add(slab(3.1, 0.86, 0.05, 0.08, 0.012), new THREE.MeshStandardMaterial({ color: "#08090a", roughness: 0.16 }), -0.52, CASE_H + 0.04, -1.1);
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.92, 0.73),
    new THREE.MeshBasicMaterial({ map: screenMap, toneMapped: false })
  );
  screen.rotation.x = -Math.PI / 2;
  screen.position.set(-0.52, CASE_H + 0.094, -1.1);
  pad.add(screen);

  // Knob
  const knob = new THREE.Group();
  knob.position.set(1.56, CASE_H + 0.05, -1.1);
  pad.add(knob);
  const knurl = new THREE.Shape();
  for (let i = 0; i <= 144; i++) {
    const a = (i / 144) * Math.PI * 2;
    const r = 0.37 + (i % 2 ? 0.009 : -0.009);
    if (i) knurl.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else knurl.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const knobShape = new THREE.ExtrudeGeometry(knurl, { depth: 0.34, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 4 });
  knobShape.rotateX(-Math.PI / 2);
  add(knobShape, new THREE.MeshStandardMaterial({ color: "#bdbab2", metalness: 0.95, roughness: 0.3 }), 0, 0.04, 0, knob);
  add(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 48), dark, 0, 0, 0, knob);
  add(new THREE.BoxGeometry(0.035, 0.012, 0.17), dark, 0, 0.412, -0.22, knob);
  knob.traverse((part) => (part.userData.knob = true));

  // Cable, leaving out of the back
  const cable = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.7, 0.28, -1.7),
    new THREE.Vector3(0.7, 0.24, -2.3),
    new THREE.Vector3(1.0, 0.07, -3.2),
    new THREE.Vector3(2.4, 0.07, -4.1),
    new THREE.Vector3(3.6, 0.07, -5.8),
    new THREE.Vector3(3.2, 0.07, -11),
  ]);
  add(new THREE.TubeGeometry(cable, 90, 0.06, 12), dark);
  add(new THREE.CylinderGeometry(0.1, 0.1, 0.34, 20).rotateX(Math.PI / 2), dark, 0.7, 0.28, -1.86);

  let selected: KeyId | null = null;
  let knobAngle = 0;
  let knobGoal = 0;
  let last = performance.now();
  let now = 0;
  const greet = () => display.set(null, "Hello", now);
  greet();

  // Pointer
  const ray = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  const lean = { x: 0, y: 0, gx: 0, gy: 0 };
  let hovered: KeyId | null = null;
  let overKnob = false;
  const pick = (e: PointerEvent | WheelEvent) => {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const first = ray.intersectObjects(pad.children, true)[0]?.object;
    hovered = (first?.userData.id as KeyId | undefined) ?? null;
    overKnob = Boolean(first?.userData.knob);
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pick(e);
    host.style.cursor = hovered || overKnob ? "pointer" : "";
    lean.gx = (e.clientX / window.innerWidth) * 2 - 1;
    lean.gy = (e.clientY / window.innerHeight) * 2 - 1;
  };
  let start = { x: 0, y: 0 };
  const onDown = (e: PointerEvent) => {
    pick(e);
    start = { x: e.clientX, y: e.clientY };
    const cap = caps.find((k) => k.id === hovered);
    if (cap) cap.held = true;
  };
  const onUp = (e: PointerEvent) => {
    const cap = caps.find((k) => k.held);
    if (cap) cap.held = false;
    // A drag is a scroll on phones, not a press.
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) return;
    if (cap) onPress(cap.id);
    else if (overKnob) onTurn(1);
  };
  const onCancel = () => caps.forEach((cap) => (cap.held = false));
  let turned = 0;
  const onWheel = (e: WheelEvent) => {
    pick(e);
    if (!overKnob) return;
    e.preventDefault();
    if (performance.now() - turned < 220 || Math.abs(e.deltaY) < 4) return;
    turned = performance.now();
    onTurn(e.deltaY > 0 ? 1 : -1);
  };
  const canvas = renderer.domElement;
  window.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onCancel);
  canvas.addEventListener("wheel", onWheel, { passive: false });

  // Camera: a yaw, pitch and distance that ease toward the current pose.
  const pose = { yaw: 0.9, pitch: 0.5, far: 1.35 };
  const look = new THREE.Vector3(0, 0.28, -0.05);
  let fit = 12;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    fit = Math.max(2.35 / tan, 3.2 / (tan * camera.aspect));
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  let seen = true;
  const watcher = new IntersectionObserver(([entry]) => (seen = entry.isIntersecting));
  watcher.observe(host);
  let lastDraw = -1;

  renderer.setAnimationLoop(() => {
    const time = performance.now();
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    if (!seen) return;
    now += dt;
    const ease = (rate: number) => (still ? 1 : 1 - Math.exp(-dt * rate));

    for (const cap of caps) {
      const goal = cap.held ? -0.24 : cap.id === selected ? -0.2 : cap.id === hovered ? 0.03 : 0;
      for (let i = 0; i < 4; i++) {
        cap.v += ((goal - cap.y) * 900 - cap.v * 34) * (dt / 4);
        cap.y += cap.v * (dt / 4);
      }
      if (still) cap.y = goal;
      cap.mesh.position.y = REST + cap.y;
    }
    knobAngle += (knobGoal - knobAngle) * ease(10);
    knob.rotation.y = knobAngle;

    lean.x += (lean.gx - lean.x) * ease(3);
    lean.y += (lean.gy - lean.y) * ease(3);
    const index = KEYS.findIndex((key) => key.id === selected);
    const side = index < 0 ? 0 : ((index % 4) - 1.5) / 1.5;
    const goal = index < 0 ? { yaw: 0.52, pitch: 0.82, far: 1.02 } : { yaw: 0.26 + side * 0.2, pitch: 0.98, far: 0.98 };
    pose.yaw += (goal.yaw - pose.yaw) * ease(2.6);
    pose.pitch += (goal.pitch - pose.pitch) * ease(2.6);
    pose.far += (goal.far - pose.far) * ease(2.6);
    const yaw = pose.yaw - (still ? 0 : lean.x * 0.12);
    const pitch = pose.pitch + (still ? 0 : lean.y * 0.05);
    const d = fit * pose.far;
    camera.position.set(
      look.x + Math.sin(yaw) * Math.cos(pitch) * d,
      look.y + Math.sin(pitch) * d,
      look.z + Math.cos(yaw) * Math.cos(pitch) * d
    );
    camera.lookAt(look);

    if (now - lastDraw > 1 / 24) {
      lastDraw = now;
      display.draw(now, still);
      screenMap.needsUpdate = true;
    }
    renderer.render(scene, camera);
  });

  return {
    select: (id) => {
      const from = KEYS.findIndex((key) => key.id === selected);
      const to = KEYS.findIndex((key) => key.id === id);
      if (id !== selected) knobGoal -= (to - from) * (Math.PI / 6);
      selected = id;
      if (id) display.set(id, KEYS[to].name, now);
      else greet();
    },
    dispose: () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      watcher.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const material = object.material as THREE.MeshStandardMaterial;
        material.map?.dispose();
        material.dispose();
      });
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
