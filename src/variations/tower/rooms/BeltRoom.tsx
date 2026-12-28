import { useEffect, useState } from "react";
import { Room } from "../Room";

/** Seconds for one picture to cross the belt, and how many are on it. */
const TRIP = 6;
const ON_BELT = 4;

const PICTURES = [
  { sky: "#5fd0ff", land: "#2456a8", sun: "#ffd84a" },
  { sky: "#ffc531", land: "#ff5a36", sun: "#fff" },
  { sky: "#1d1a33", land: "#7a3fa8", sun: "#ffd3dc" },
  { sky: "#fff", land: "#1f8a5b", sun: "#ff5a36" },
];

/** Flow Batch Automator: pictures drop into the folder with nobody clicking Save. */
export function BeltRoom() {
  const [running, setRunning] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setSaved((n) => (n + 1) % 1000), (TRIP / ON_BELT) * 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <Room
      action={running ? "Stop the belt" : "Start the belt"}
      onAction={() => setRunning(!running)}
      hint="Every finished picture goes straight into the folder. No Save As box."
    >
      {/* The machine that makes them */}
      <path fill="#1d1a33" opacity=".14" d="M24 60h176v300H24z" />
      <path fill="#7a3fa8" d="M-10 40h190v316H-10z" />
      <path fill="#5c2b85" d="M150 40h30v316h-30z" />
      <rect x="14" y="70" width="112" height="78" rx="8" fill="#1d1a33" />
      <text x="70" y="119" textAnchor="middle" fontSize="28" fill="#7dff8a">
        {running ? "2K" : "Idle"}
      </text>
      <circle cx="36" cy="186" r="14" fill="#ffc531" />
      <circle cx="74" cy="186" r="14" fill="#ff5a36" />
      <circle cx="112" cy="186" r="14" fill="#fff" />
      <path fill="#1d1a33" d="M40 246h140v110H40z" />
      <path fill="#7a3fa8" d="M40-900h50V40H40z" />

      <path fill="#b8407a" d="M0 552h800v68H0z" />
      <path fill="#d95c97" d="M0 552h800v12H0z" />

      <g className="belt" data-running={running || undefined}>
        {PICTURES.map((picture, i) => (
          <g key={picture.sky} className="picture" style={{ animationDelay: `${(-i * TRIP) / ON_BELT}s` }}>
            <rect x="-54" y="262" width="108" height="92" rx="6" fill="#fff" />
            <path fill={picture.sky} d="M-44 272h88v72h-88z" />
            <circle cx="20" cy="294" r="11" fill={picture.sun} />
            <path fill={picture.land} d="M-44 344v-22l28-26 26 24 14-10 20 18v16z" />
          </g>
        ))}
        {/* Front of the machine, so pictures come out from behind it */}
        <path fill="#7a3fa8" d="M-10 220h60v136H-10z" />
        <rect x="-20" y="356" width="610" height="54" rx="27" fill="#1d1a33" />
        {[20, 128, 236, 344, 452, 560].map((x) => (
          <g key={x} className="roller" style={{ transformOrigin: `${x}px 383px` }}>
            <circle cx={x} cy="383" r="18" fill="#8d86b8" />
            <path stroke="#1d1a33" strokeWidth="5" d={`M${x - 12} 383h24`} />
          </g>
        ))}
        <path fill="#1d1a33" d="M60 410h18v160H60zM500 410h18v160h-18z" />
      </g>

      {/* The folder */}
      <path fill="#1d1a33" opacity=".2" d="M566 420H800v150H566z" />
      <path fill="#d69a0a" d="M548 388q0-12 12-12h70l22 26h126q12 0 12 12v156H548z" />
      <path fill="#ffc531" d="M536 440h268l-14 130H548z" />
      <text x="669" y="516" textAnchor="middle" fontSize="54" fill="#1d1a33">
        {saved}
      </text>
      <text x="669" y="548" textAnchor="middle" fontSize="22" fill="#1d1a33">
        saved
      </text>
    </Room>
  );
}
