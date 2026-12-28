import { useEffect, useState } from "react";
import { Room } from "../Room";

/** Height of each bar in the voice, as a share of the tallest. */
const VOICE = [0.3, 0.5, 0.85, 0.6, 1, 0.7, 0.4, 0.75, 0.95, 0.55, 0.8, 0.45, 0.9, 0.65, 0.35, 0.6, 0.3];

/** Resonance: pull the first line out and the backup carries the voice. */
export function StudioRoom() {
  const [plugged, setPlugged] = useState(true);
  const [quiet, setQuiet] = useState(false);

  useEffect(() => {
    if (!quiet) return;
    const id = window.setTimeout(() => setQuiet(false), 450);
    return () => window.clearTimeout(id);
  }, [quiet]);

  const backup = !plugged && !quiet;

  return (
    <Room
      action={plugged ? "Unplug line 1" : "Plug line 1 back in"}
      onAction={() => {
        setQuiet(plugged);
        setPlugged(!plugged);
      }}
      hint={plugged ? "Someone is recording. See what happens." : "The backup key took over and the voice kept going."}
    >
      {/* Foam on the wall */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) =>
        [0, 1].map((r) => (
          <g key={`${i}-${r}`} transform={`translate(${24 + i * 96} ${-56 + r * 96})`}>
            <path fill="#8d1230" d="M0 0h88v88H0z" />
            <path fill="#c92b50" d={(i + r) % 2 ? "M0 0h88L44 44z" : "M0 0v88l44-44z"} />
            <path fill="#6b0b24" d={(i + r) % 2 ? "M0 88h88L44 44z" : "M88 0v88L44 44z"} />
          </g>
        ))
      )}
      <rect x="300" y="4" width="200" height="66" rx="12" fill="#1d1a33" />
      <text x="400" y="49" textAnchor="middle" fontSize="33" fill={quiet ? "#7a5365" : "#ffd84a"}>
        On air
      </text>

      {/* The voice */}
      <g fill="#ffd3dc" data-quiet={quiet || undefined}>
        {VOICE.map((size, i) => (
          <rect
            key={i}
            className="bar"
            x={48 + i * 42}
            y={270 - size * 86}
            width="24"
            height={size * 172}
            rx="12"
            style={{ animationDelay: `${-((i * 0.37) % 1.4)}s` }}
          />
        ))}
      </g>

      {/* Microphone */}
      <path fill="none" stroke="#1d1a33" strokeWidth="14" strokeLinejoin="round" d="M400 370V470" />
      <path fill="none" stroke="#1d1a33" strokeWidth="12" d="M330 250v40a70 70 0 0 0 140 0v-40" />
      <rect x="348" y="156" width="104" height="184" rx="52" fill="#f3f5fb" />
      <path fill="#b8c0d8" d="M400 156a52 52 0 0 1 52 52v80a52 52 0 0 1-52 52q32-14 32-92t-32-92z" />
      <path stroke="#1d1a33" strokeWidth="6" d="M348 214h104M348 238h104M348 262h104" />

      {/* Mixing desk with two sockets */}
      <path fill="#4d0a1d" d="M0 552h800v68H0z" />
      <path fill="#1d1a33" d="M96 452H704L744 580H56Z" />
      <path fill="#332e57" d="M96 452H704L710 470H90Z" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${312 + i * 44} 488)`}>
          <path fill="#5a5388" d="M-3 0h6v74h-6z" />
          <rect x="-13" y={14 + ((i * 23) % 44)} width="26" height="16" rx="4" fill="#fff" />
        </g>
      ))}
      {[
        { label: "Line 1", x: 180, live: plugged, seated: plugged, colour: "#ffc531" },
        { label: "Backup", x: 620, live: backup, seated: true, colour: "#5fd0ff" },
      ].map((line) => (
        <g key={line.label} transform={`translate(${line.x} 0)`}>
          <circle cx="0" cy="520" r="24" fill="#5a5388" />
          <circle cx="0" cy="520" r="11" fill="#0f0d1f" />
          <circle cx="56" cy="506" r="9" fill={line.live ? "#7dff8a" : "#5a5388"} />
          <text x="0" y="567" textAnchor="middle" fontSize="19" fill="#fff">
            {line.label}
          </text>
          <g className="plug" style={{ translate: line.seated ? "0 0" : "-74px 62px", rotate: line.seated ? "0deg" : "38deg" }}>
            <path fill="none" stroke={line.colour} strokeWidth="10" strokeLinecap="round" d={line.x < 400 ? "M-10 476C-20 400-150 420-190 640" : "M10 476C20 400 150 420 190 640"} />
            <rect x="-15" y="468" width="30" height="50" rx="8" fill={line.colour} />
            <path fill="#1d1a33" opacity=".2" d="M4 468h3q8 0 8 8v34q0 8-8 8H4z" />
          </g>
        </g>
      ))}
    </Room>
  );
}
