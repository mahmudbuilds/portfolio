import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { worlds } from "../worlds";

const VERTEX = /* glsl */ `
attribute float aTurn;
varying float vTurn;
void main(){ vTurn=aTurn; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }
`;
// Brightest at the planet and fading back along the way it came.
const FRAGMENT = /* glsl */ `
varying float vTurn;
uniform vec3 uColor;
void main(){ gl_FragColor=vec4(mix(vec3(1.0),uColor,0.6),0.05+0.34*pow(1.0-vTurn,3.0)); }
`;

const SEGMENTS = 360;

export function Orbits() {
  const lines = useMemo(
    () =>
      worlds.map((w) => {
        const start = THREE.MathUtils.degToRad(w.angle);
        const positions = new Float32Array((SEGMENTS + 1) * 3);
        const turns = new Float32Array(SEGMENTS + 1);
        for (let i = 0; i <= SEGMENTS; i++) {
          const t = i / SEGMENTS;
          const a = start - t * Math.PI * 2;
          // The orbit is tilted so it passes through the planet's height.
          positions.set([Math.cos(a) * w.orbit, w.height * Math.cos(t * Math.PI * 2), Math.sin(a) * w.orbit], i * 3);
          turns[i] = t;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        g.setAttribute("aTurn", new THREE.BufferAttribute(turns, 1));
        const m = new THREE.ShaderMaterial({
          vertexShader: VERTEX,
          fragmentShader: FRAGMENT,
          uniforms: { uColor: { value: new THREE.Color(w.accent) } },
          transparent: true,
          depthWrite: false,
        });
        const line = new THREE.Line(g, m);
        line.frustumCulled = false;
        return line;
      }),
    []
  );
  useEffect(
    () => () =>
      lines.forEach((l) => {
        l.geometry.dispose();
        l.material.dispose();
      }),
    [lines]
  );
  return lines.map((line, i) => <primitive key={worlds[i].id} object={line} />);
}
