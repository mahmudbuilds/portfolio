import { useEffect, useState } from "react";
import { Room } from "../Room";

const ROWS = 4;
/** Line widths on the page, left column then right. */
const LINES = [150, 128, 146, 96, 140, 150, 112, 132];

/** Order each line is read in: down the columns, or straight across the page. */
const down = (i: number) => i;
const across = (i: number) => (i < ROWS ? i * 2 : (i - ROWS) * 2 + 1);

/** ResuMind: shows why reading a two-column page straight across scrambles it. */
export function ReadingRoom() {
  const [columns, setColumns] = useState(true);
  const [at, setAt] = useState(LINES.length);
  const order = columns ? down : across;

  useEffect(() => {
    if (at >= LINES.length) return;
    const id = window.setTimeout(() => setAt(at + 1), 260);
    return () => window.clearTimeout(id);
  }, [at]);

  return (
    <Room
      action={columns ? "Read it straight across" : "Read it by column"}
      onAction={() => {
        setColumns(!columns);
        setAt(0);
      }}
      hint={
        columns
          ? "ResuMind finishes the left column before it starts the right one."
          : "Plain PDF text extraction does this, and the two columns get mixed up."
      }
    >
      {/* Shelves */}
      <path fill="#0f4a35" d="M36-40h110v600H36zM654-40h110v600H654z" />
      {[60, 200, 340, 480].map((y, r) => (
        <g key={y}>
          {[0, 1, 2, 3].map((i) => {
            const tint = ["#ff5a36", "#ffc531", "#ffd3dc", "#5fd0ff"];
            const tall = 78 + ((i * 17 + r * 11) % 26);
            return (
              <g key={i}>
                <rect x={44 + i * 23} y={y - tall} width="20" height={tall} fill={tint[(i + r) % 4]} />
                <rect x={664 + i * 23} y={y - tall + 8} width="20" height={tall - 8} fill={tint[(i + r + 2) % 4]} />
              </g>
            );
          })}
          <path fill="#ff9d5c" d={`M30 ${y}h122v12H30zM648 ${y}h122v12H648z`} />
        </g>
      ))}

      <path fill="#7a3a26" d="M0 552h800v68H0z" />
      <path fill="#a5553a" d="M0 552h800v12H0z" />

      {/* Easel and the page on it */}
      <path fill="none" stroke="#5b2a1c" strokeWidth="14" strokeLinecap="round" d="M250 470L206 586M550 470L594 586M400-30V20" />
      <path fill="#0b3325" opacity=".5" d="M212 18H616V516H212z" />
      <path fill="#fff" d="M198 2H602V500H198z" />
      <path fill="#5b2a1c" d="M176 492h448v18H176z" />
      <circle cx="246" cy="54" r="26" fill="#ffc531" />
      <path fill="#1d1a33" d="M288 34h190v18H288z" />
      <path fill="#b8c0d8" d="M288 62h130v10H288z" />
      <path fill="#dfe4f0" d="M398 108h4v370h-4z" />
      {LINES.map((width, i) => {
        const turn = order(i);
        const seen = turn < at;
        const x = i < ROWS ? 222 : 420;
        const y = 116 + (i % ROWS) * 92;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <rect className="read" x="-8" y="-6" width="174" height="78" rx="8" fill="#ffe27a" opacity={turn === at - 1 && at < LINES.length ? 1 : 0} />
            <circle cx="16" cy="18" r="17" fill={seen ? (columns ? "#1f8a5b" : "#ff5a36") : "#dfe4f0"} />
            <text x="16" y="25" textAnchor="middle" fontSize="20" fill={seen && columns ? "#fff" : "#1d1a33"} opacity={seen ? 1 : 0}>
              {turn + 1}
            </text>
            <path fill="#8a93ad" d={`M42 12h${width - 42}v12H42zM0 46h${width}v9H0zM0 62h${width - 34}v9H0z`} />
          </g>
        );
      })}
    </Room>
  );
}
