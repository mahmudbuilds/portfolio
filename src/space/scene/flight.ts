import * as THREE from "three";
import { STOP, worlds } from "../worlds";

/** Mutable state shared between the DOM and the render loop without re-rendering React. */
export interface Flight {
  /** Position along the flight path. 2 means docked at stop 2, 2.5 is halfway to stop 3. */
  progress: number;
  /** Smoothed progress, which is where the camera actually is. */
  shown: number;
  pointerX: number;
  pointerY: number;
  /** World the visitor has landed on, or -1 while in flight. */
  landed: number;
  /** Spin added by dragging a planet. */
  dragSpin: number[];
  dragVelocity: number[];
  /** Hero labels, moved every frame to sit beside their planet. */
  labels: (HTMLElement | null)[];
  /** Requests a frame when the loop is running on demand (reduced motion). */
  invalidate: (() => void) | null;
}

export function createFlight(): Flight {
  return {
    progress: 0,
    shown: 0,
    pointerX: 0,
    pointerY: 0,
    landed: -1,
    dragSpin: worlds.map(() => 0),
    dragVelocity: worlds.map(() => 0),
    labels: [],
    invalidate: null,
  };
}

export const FOV = 38;
export const SUN_RADIUS = 5;
export const BLACK_HOLE_POSITION = new THREE.Vector3(-70, 6, 190);
const UP = new THREE.Vector3(0, 1, 0);

export const worldPositions = worlds.map((w) => {
  const a = THREE.MathUtils.degToRad(w.angle);
  return new THREE.Vector3(Math.cos(a) * w.orbit, w.height, Math.sin(a) * w.orbit);
});

export interface Pose {
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  /** Lens shift in normalised device units. Moves the subject without distorting it. */
  shift: THREE.Vector2;
}

function pose(position: THREE.Vector3, target: THREE.Vector3, shiftX = 0, shiftY = 0, up = UP): Pose {
  const m = new THREE.Matrix4().lookAt(position, target, up);
  return {
    position,
    quaternion: new THREE.Quaternion().setFromRotationMatrix(m),
    shift: new THREE.Vector2(shiftX, shiftY),
  };
}

function dockDirection(index: number): THREE.Vector3 {
  const w = worlds[index];
  const toSun = worldPositions[index].clone().setY(0).normalize().negate();
  return toSun
    .applyAxisAngle(UP, THREE.MathUtils.degToRad(w.phase))
    .setY(w.elevation)
    .normalize();
}

/** Distance at which a sphere of radius 1 fills the space the layout leaves for it. */
function dockDistance(aspect: number): number {
  const half = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const wide = aspect > 1;
  const screenRadius = wide ? Math.min(0.78, aspect * 0.45) : Math.min(0.42, aspect * 0.76);
  return 1 / (half * screenRadius);
}

export function buildPoses(aspect: number): Pose[] {
  const wide = aspect > 1;
  const poses: Pose[] = [];

  // The planets line up away from the sun, so seen side-on they are all half lit.
  // Tall screens look down from above instead and get the same line running down the page.
  poses[STOP.hero] = wide
    ? pose(new THREE.Vector3(-62, 17, 40), new THREE.Vector3(4, -1, 31), 0.04, 0.3)
    : pose(new THREE.Vector3(0, 185, 38), new THREE.Vector3(3, 0, 34), 0, 0.42, new THREE.Vector3(0, 0, -1));

  worlds.forEach((w, i) => {
    const p = worldPositions[i];
    // The ringed planet needs more room than the others.
    const distance = dockDistance(aspect) * w.radius * (w.id === "resonance" ? 1.32 : 1);
    poses[STOP.firstWorld + i] = pose(
      p.clone().addScaledVector(dockDirection(i), distance),
      p,
      wide ? 0.42 * w.side : 0,
      wide ? 0 : 0.46
    );
  });

  // Skims the asteroid belt with the sun far behind it.
  poses[STOP.rules] = pose(new THREE.Vector3(-8, 5.5, 108), new THREE.Vector3(-26, 1, 84));
  // Looks back at the whole system from outside.
  poses[STOP.about] = pose(
    new THREE.Vector3(-30, 34, 150),
    new THREE.Vector3(0, 0, 0),
    wide ? 0.4 : 0,
    wide ? 0.36 : 0.5
  );
  // Faces open sky, so the star chart has the screen to itself.
  poses[STOP.stack] = pose(new THREE.Vector3(-52, 30, 160), new THREE.Vector3(-160, 70, 190));
  const hole = BLACK_HOLE_POSITION;
  poses[STOP.contact] = pose(
    hole.clone().add(new THREE.Vector3(8, 3.4, -27).multiplyScalar(wide ? 1 : 1.55)),
    hole,
    wide ? 0.5 : 0,
    wide ? 0.2 : 0.46
  );

  return poses;
}

/**
 * Camera just above the ground in low morning light, looking down enough to put
 * the horizon in the upper third of the screen.
 */
export function landingPose(index: number): { direction: THREE.Vector3; altitude: number; target: THREE.Vector3 } {
  const p = worldPositions[index];
  const toSun = p.clone().negate().normalize();
  const side = Math.sign(worlds[index].phase);
  const altitude = 1.09;
  const direction = toSun.clone().applyAxisAngle(UP, THREE.MathUtils.degToRad(66 * side)).normalize();
  const heading = toSun.addScaledVector(direction, -toSun.dot(direction)).normalize();
  heading.applyAxisAngle(direction, THREE.MathUtils.degToRad(50 * side));
  const pitch = THREE.MathUtils.degToRad(-30);
  const target = p
    .clone()
    .addScaledVector(direction, worlds[index].radius * altitude)
    .addScaledVector(heading, Math.cos(pitch))
    .addScaledVector(direction, Math.sin(pitch));
  return { direction, altitude, target };
}

/** Planets are drawn larger in the opening view, where they would otherwise be specks. */
export function heroScale(index: number, progress: number): number {
  const extra = worlds[index].id === "resonance" ? 0.15 : 0.9;
  return 1 + extra * (1 - THREE.MathUtils.smoothstep(progress, 0, 0.75));
}

const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Writes the pose at a fractional stop into `out`. The path climbs between stops to clear the planets. */
export function samplePath(poses: Pose[], progress: number, out: Pose): void {
  const max = poses.length - 1;
  const p = THREE.MathUtils.clamp(progress, 0, max);
  const i = Math.min(Math.floor(p), max - 1);
  const t = smooth(p - i);
  const a = poses[i];
  const b = poses[i + 1];
  out.position.lerpVectors(a.position, b.position, t);
  out.position.y += Math.sin(Math.PI * t) * a.position.distanceTo(b.position) * 0.14;
  out.quaternion.slerpQuaternions(a.quaternion, b.quaternion, t);
  out.shift.lerpVectors(a.shift, b.shift, t);
}
