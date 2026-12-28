import { useState } from "react";
import { Room } from "../Room";

const FLATMATES = [
  { name: "Tobi", x: 190, skin: "#6f3d25", top: "#ff5a36", legs: "#2f4fc4" },
  { name: "Amina", x: 370, skin: "#8a4f30", top: "#fff", legs: "#1d1a33" },
  { name: "Dayo", x: 550, skin: "#5b301d", top: "#ffc531", legs: "#7a3a26" },
];

function Hair({ name }: { name: string }) {
  if (name === "Amina")
    return <path fill="#2b46b0" d="M-46-4C-48-58 48-58 46-4C52 34 58 52 52 78H28L34-6Q0-30-34-6L-28 78H-52C-58 52-52 34-46-4Z" />;
  if (name === "Dayo")
    return (
      <g fill="#1d1a33">
        <circle cx="0" cy="-40" r="30" />
        <circle cx="-30" cy="-26" r="22" />
        <circle cx="30" cy="-26" r="22" />
      </g>
    );
  return <path fill="#1d1a33" d="M-36-6V-26Q-34-50 0-50T36-26V-6Q30-24 0-24T-36-6Z" />;
}

/** Rumi: the lights are off until all three flatmates have paid their share. */
export function BillRoom() {
  const [paid, setPaid] = useState(0);
  const lit = paid === FLATMATES.length;

  return (
    <Room
      action={lit ? "Start the next bill" : `Pay ${FLATMATES[paid].name}’s share`}
      onAction={() => setPaid(lit ? 0 : paid + 1)}
      hint={lit ? "The pot is full, so the meter topped itself up." : "The power is off until all three shares are in."}
      on={lit}
    >
      <circle className="glow" cx="280" cy="80" r="330" fill="#fff" opacity={lit ? 0.35 : 0} />
      <path stroke="#1d1a33" strokeWidth="5" d="M280-900V40" />
      <path fill="#1d1a33" d="M262 36h36v26h-36z" />
      <circle className="glow" cx="280" cy="88" r="34" fill={lit ? "#ffe04d" : "#8b86ad"} />

      {/* The prepaid meter */}
      <path fill="#1d1a33" opacity=".2" d="M578 42h160v170H578z" />
      <rect x="566" y="30" width="160" height="170" rx="12" fill="#f3f5fb" />
      <path fill="#cdd3e4" d="M700 30h14q12 0 12 12v146q0 12-12 12h-14z" />
      <rect x="582" y="48" width="108" height="50" rx="6" fill={lit ? "#c9f26b" : "#5d6a55"} />
      <text x="636" y="82" textAnchor="middle" fontSize="25" fill="#1d1a33">
        ₦{(paid * 4000).toLocaleString("en-NG")}
      </text>
      {FLATMATES.map((mate, i) => (
        <circle
          key={mate.name}
          cx={602 + i * 34}
          cy="126"
          r="10"
          fill={i < paid ? "#ff5a36" : "#cdd3e4"}
        />
      ))}
      <path fill="#1d1a33" d="M588 156h96v12h-96z" />
      <path fill="none" stroke="#1d1a33" strokeWidth="7" d="M646 200V340" />

      <path fill="#a53a22" d="M0 552h800v68H0z" />
      <path fill="#d3563a" d="M0 552h800v12H0z" />
      {FLATMATES.map((mate, i) => {
        const done = i < paid;
        return (
          <g key={mate.name} transform={`translate(${mate.x} 0)`}>
            <ellipse cx="14" cy="582" rx="86" ry="12" fill="#1d1a33" opacity=".25" />
            <path fill={mate.legs} d="M-46 420H46L42 572H8L2 462L-8 572H-42Z" />
            <path fill="#1d1a33" d="M-50 566h44v18h-54q0-14 10-18zM6 566h44q10 4 10 18H6z" />
            <path fill={mate.skin} d="M-14 268h28v40h-28z" />
            <path fill={mate.top} d="M-30 296H30Q62 300 62 338V438H-62V338Q-62 300-30 296Z" />
            <path fill="#1d1a33" opacity=".12" d="M22 296h8q32 4 32 42v100H34z" />
            {/* The arm goes up once this share is paid. */}
            <g className="arm" style={{ rotate: done ? "-148deg" : "0deg" }}>
              <path fill={mate.top} d="M34 312Q62 306 68 336L78 400H48Z" />
              <path fill={mate.skin} d="M50 398h27l3 34q-2 16-15 16t-14-14z" />
            </g>
            <path fill={mate.skin} d="M-48 398h-27l-3 34q2 16 15 16t14-14z" />
            <path fill={mate.top} d="M-34 312Q-62 306-68 336L-78 400H-48Z" />
            <g transform="translate(0 236)">
              {mate.name === "Dayo" && <Hair name={mate.name} />}
              <rect x="-36" y="-42" width="72" height="86" rx="34" fill={mate.skin} />
              {mate.name !== "Dayo" && <Hair name={mate.name} />}
              <circle cx="-13" cy="4" r="4.5" fill="#1d1a33" />
              <circle cx="13" cy="4" r="4.5" fill="#1d1a33" />
              <path
                fill="none"
                stroke="#1d1a33"
                strokeWidth="4"
                strokeLinecap="round"
                d={lit ? "M-13 20Q0 36 13 20" : done ? "M-10 22Q0 29 10 22" : "M-8 24H8"}
              />
            </g>
            <g
              className="coin"
              style={{
                translate: done ? `${638 - mate.x}px 62px` : "-64px 432px",
                opacity: done ? 0 : 1,
              }}
            >
              <circle r="20" fill="#ffc531" stroke="#a8700a" strokeWidth="4" />
              <text y="8" textAnchor="middle" fontSize="22" fill="#7a4d00">
                ₦
              </text>
            </g>
          </g>
        );
      })}
    </Room>
  );
}
