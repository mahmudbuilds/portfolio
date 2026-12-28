import { useEffect, useState } from "react";
import { Room } from "../Room";

type Stage = "ready" | "racing" | "sold";

function Box({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill="#ff8a3c" d="M0 0h110v92H0z" />
      <path fill="#d9641c" d="M84 0h26v92H84z" />
      <path fill="#ffd0a3" d="M44 0h22v92H44z" />
    </g>
  );
}

function Trolley({ flip, label }: { flip?: boolean; label: string }) {
  return (
    <g>
      <g transform={flip ? "scale(-1 1)" : undefined}>
        <path fill="none" stroke="#1d1a33" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" d="M-104 384H-84L-66 540H72" />
        <circle cx="-46" cy="566" r="19" fill="#1d1a33" />
        <circle cx="52" cy="566" r="19" fill="#1d1a33" />
        <circle cx="-46" cy="566" r="7" fill="#fff" />
        <circle cx="52" cy="566" r="7" fill="#fff" />
      </g>
      <rect x={flip ? 34 : -128} y="352" width="94" height="38" rx="8" fill="#fff" />
      <text x={flip ? 81 : -81} y="378" textAnchor="middle" fontSize="20" fill="#1d1a33">
        {label}
      </text>
    </g>
  );
}

/** Inventry: two orders race for the last box and only one of them gets it. */
export function StockRoom() {
  const [stage, setStage] = useState<Stage>("ready");

  useEffect(() => {
    if (stage !== "racing") return;
    const id = window.setTimeout(() => setStage("sold"), 1000);
    return () => window.clearTimeout(id);
  }, [stage]);

  const left = stage === "ready" ? 130 : stage === "racing" ? 268 : 150;
  const right = stage === "ready" ? 670 : stage === "racing" ? 532 : 650;
  const box = stage === "sold" ? { x: 98, y: 442 } : { x: 345, y: 368 };

  return (
    <Room
      action={stage === "ready" ? "Send both orders at once" : stage === "racing" ? "Sending" : "Restock the shelf"}
      onAction={() => stage !== "racing" && setStage(stage === "ready" ? "racing" : "ready")}
      hint={
        stage === "sold"
          ? "Order A got it. Order B was told straight away, and the count stopped at zero."
          : "Two orders, one box left on the shelf."
      }
    >
      {/* Racking */}
      <path fill="#1d1a33" opacity=".14" d="M60-20h700v560H60z" />
      <path fill="#2456a8" d="M40-40h16v600H40zM264-40h16v600h-16zM520-40h16v600h-16zM744-40h16v600h-16z" />
      <path fill="#ffc531" d="M40 84h720v16H40zM40 236h720v16H40z" />
      <path fill="#d69a0a" d="M40 100h720v6H40zM40 252h720v6H40z" />
      {/* Marks where boxes used to be */}
      <path fill="none" stroke="#2456a8" strokeWidth="4" strokeDasharray="12 10" d="M80 2h100v80H80zM580 2h100v80H580zM90 154h100v80H90zM610 154h100v80H610z" />

      <rect x="300" y="-14" width="200" height="180" rx="14" fill="#1d1a33" />
      <text x="400" y="100" textAnchor="middle" fontSize="116" fill={stage === "sold" ? "#ff8a3c" : "#fff"}>
        {stage === "sold" ? 0 : 1}
      </text>
      <text x="400" y="142" textAnchor="middle" fontSize="24" fill="#fff">
        in stock
      </text>

      <path fill="#3b6b94" d="M0 552h800v68H0z" />
      <path fill="#5f93bd" d="M0 552h800v12H0z" />
      <path fill="#1d1a33" d="M320 460h160v20H320zM336 480h16v90h-16zM448 480h16v90h-16z" />

      <g className="roll" style={{ translate: `${left}px 0` }}>
        <Trolley label="Order A" />
      </g>
      <g className="roll" style={{ translate: `${right}px 0` }}>
        <Trolley flip label="Order B" />
        <g className="pop" style={{ scale: stage === "sold" ? 1 : 0 }}>
          <rect x="-96" y="284" width="190" height="50" rx="25" fill="#ff5a36" />
          <text x="-1" y="317" textAnchor="middle" fontSize="24" fill="#1d1a33">
            Out of stock
          </text>
        </g>
      </g>
      <g className="roll" style={{ translate: `${box.x}px ${box.y}px` }}>
        <Box x={0} y={0} />
      </g>
    </Room>
  );
}
