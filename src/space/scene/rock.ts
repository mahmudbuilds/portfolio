import * as THREE from "three";
import { createRandom } from "./random";

/** A lumpy sphere with a few flattened impacts. */
export function buildRock(seed: number, roughness: number, detail = 3): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const random = createRandom(seed);
  const position = g.getAttribute("position");
  const waves = Array.from({ length: 9 }, () => ({
    dir: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(),
    f: 1.5 + random() * 5,
    p: random() * 6,
  }));
  const dents = Array.from({ length: 7 }, () => ({
    dir: new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize(),
    size: 0.25 + random() * 0.4,
  }));
  const v = new THREE.Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i).normalize();
    let h = 1;
    for (const w of waves) h += (Math.sin(v.dot(w.dir) * w.f + w.p) * roughness) / Math.sqrt(w.f);
    for (const d of dents) {
      const reach = v.distanceTo(d.dir) / d.size;
      if (reach < 1) h -= (1 - reach * reach) * roughness * 0.9;
    }
    position.setXYZ(i, v.x * h, v.y * h, v.z * h);
  }
  g.computeVertexNormals();
  return g;
}
