import { useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { STOP, worlds } from "../worlds";
import { buildPoses, heroScale, landingPose, samplePath, worldPositions, type Flight, type Pose } from "./flight";

const damp = THREE.MathUtils.damp;

export function CameraRig({ flightRef, reducedMotion }: { flightRef: RefObject<Flight>; reducedMotion: boolean }) {
  const size = useThree((s) => s.size);
  const aspect = size.width / size.height;
  const poses = useMemo(() => buildPoses(aspect), [aspect]);

  const rig = useRef({
    progress: null as number | null,
    sway: new THREE.Vector2(),
    landing: 0,
    landedOn: 0,
    pose: {
      position: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      shift: new THREE.Vector2(),
    } as Pose,
    offset: new THREE.Vector3(),
    look: new THREE.Matrix4(),
    lookQuaternion: new THREE.Quaternion(),
    turn: new THREE.Quaternion(),
    axis: new THREE.Vector3(),
    label: new THREE.Vector3(),
  });

  // Runs before the other frame callbacks, so everything else sees this frame's camera.
  useFrame((state, delta) => {
    const r = rig.current;
    const flight = flightRef.current;
    const camera = state.camera as THREE.PerspectiveCamera;
    const dt = Math.min(delta, 0.05);

    const previous = r.progress ?? flight.progress;
    if (reducedMotion) {
      // Cut between stops instead of flying.
      r.progress = Math.round(flight.progress);
      r.landing = flight.landed >= 0 ? 1 : 0;
      r.sway.set(0, 0);
    } else {
      r.progress = damp(previous, flight.progress, 7, dt);
      r.landing = damp(r.landing, flight.landed >= 0 ? 1 : 0, 2.6, dt);
      r.sway.x = damp(r.sway.x, flight.pointerX, 2.5, dt);
      r.sway.y = damp(r.sway.y, flight.pointerY, 2.5, dt);
    }
    flight.shown = r.progress;
    if (flight.landed >= 0) r.landedOn = flight.landed;

    const { position, quaternion, shift } = r.pose;
    samplePath(poses, r.progress, r.pose);

    if (r.landing > 0.001) {
      // Swing around the planet rather than through it.
      const center = worldPositions[r.landedOn];
      const { direction, altitude, target } = landingPose(r.landedOn);
      const t = THREE.MathUtils.smootherstep(r.landing, 0, 1);
      r.offset.subVectors(position, center);
      const distance = r.offset.length();
      r.offset.divideScalar(distance);
      r.turn.setFromUnitVectors(r.offset, direction);
      r.turn.slerp(r.lookQuaternion.identity(), 1 - t);
      r.offset.applyQuaternion(r.turn);
      const radius = worlds[r.landedOn].radius * altitude;
      position.copy(center).addScaledVector(r.offset, THREE.MathUtils.lerp(distance, radius, t));
      r.look.lookAt(position, target, r.axis.copy(camera.up).lerp(direction, t).normalize());
      r.lookQuaternion.setFromRotationMatrix(r.look);
      quaternion.slerp(r.lookQuaternion, t);
      shift.multiplyScalar(1 - t);
    }

    const still = 1 - r.landing * 0.8;
    camera.position.copy(position);
    camera.quaternion.copy(quaternion);
    camera.translateX(r.sway.x * 0.28 * still);
    camera.translateY(-r.sway.y * 0.18 * still);
    camera.rotateY(-r.sway.x * 0.012 * still);
    camera.rotateX(-r.sway.y * 0.008 * still);

    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] -= shift.x;
    camera.projectionMatrix.elements[9] -= shift.y;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();

    const visible = THREE.MathUtils.clamp(1 - (r.progress - STOP.hero) * 5, 0, 1) * (1 - r.landing);
    const shown = r.progress;
    flight.labels.forEach((el, i) => {
      if (!el) return;
      const p = r.label.copy(worldPositions[i]).project(camera);
      const x = (p.x * 0.5 + 0.5) * size.width;
      const y = (-p.y * 0.5 + 0.5) * size.height;
      const depth = camera.position.distanceTo(worldPositions[i]);
      const reach = ((worlds[i].radius * heroScale(i, shown)) / depth) * (size.height / 2) * camera.projectionMatrix.elements[5];
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.setProperty("--reach", `${reach.toFixed(1)}px`);
      el.style.opacity = visible.toFixed(3);
      el.style.visibility = visible < 0.02 ? "hidden" : "visible";
    });
  }, -1);

  return null;
}
