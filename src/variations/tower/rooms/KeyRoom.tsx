import { useEffect, useRef, useState } from "react";
import { Room } from "../Room";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const NOTE = "SAVED ON THIS DEVICE";
const WIDTH = 15;

/** Vesper: a workspace that answers to the keyboard. */
export function KeyRoom() {
  const [text, setText] = useState("HELLO");
  const [down, setDown] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const press = (key: string) => {
    setText((now) => (key === "BACKSPACE" ? now.slice(0, -1) : (now + key).slice(-WIDTH * 3)));
    setDown(key);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDown(""), 140);
  };

  useEffect(() => {
    let inView = false;
    const watch = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { threshold: 0.35 });
    watch.observe(ref.current!);
    const onKey = (e: KeyboardEvent) => {
      if (!inView || e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (/^[A-Z0-9.,!?]$/.test(key) || key === "BACKSPACE") press(key);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      watch.disconnect();
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer.current);
    };
  }, []);

  const lines = [];
  for (let i = 0; i < Math.max(1, text.length); i += WIDTH) lines.push(text.slice(i, i + WIDTH));
  const last = lines[lines.length - 1];

  return (
    <div ref={ref} style={{ display: "grid" }}>
      <Room
        action={text ? "Clear the note" : "Write a note"}
        onAction={() => setText(text ? "" : NOTE)}
        hint="Type on your own keyboard, or tap the keys below."
      >
        {/* Dusk through the window */}
        <rect x="40" y="-60" width="720" height="330" rx="10" fill="#191a4d" />
        <path fill="#ff7d5c" d="M54 120h692v136H54z" />
        <path fill="#e0528a" d="M54 40h692v100H54z" />
        <path fill="#7a3fa8" d="M54-46h692V52H54z" />
        <circle cx="640" cy="196" r="52" fill="#ffd84a" />
        <path fill="#2b2067" d="M54 256V204h60v-40h64v52h70v-30h52v46h230v-50h56v28h60v-54h48v44h52v56z" />
        <path fill="#191a4d" d="M200-60h12v330h-12zM588-60h12v330h-12z" />

        {/* Screen */}
        <path fill="#0f1036" d="M360 300h80v84h-80z" />
        <rect x="216" y="60" width="368" height="262" rx="18" fill="#0f1036" />
        <rect x="232" y="76" width="336" height="222" rx="8" fill="#f4f5ff" />
        <path fill="#d9dcfb" d="M232 84q0-8 8-8h320q8 0 8 8v22H232z" />
        <circle cx="250" cy="91" r="5" fill="#ff5a36" />
        <circle cx="267" cy="91" r="5" fill="#ffc531" />
        {lines.map((line, i) => (
          <text key={i} x="254" y={156 + i * 48} className="typed">
            {line}
            {line === last && i === lines.length - 1 && <tspan className="caret">|</tspan>}
          </text>
        ))}

        {/* Desk, with a keyboard big enough to tap */}
        <path fill="#ff8f6b" d="M60 372H740L800 552H0Z" />
        <path fill="#d8603f" d="M0 552h800v68H0z" />
        <path fill="#1d1a33" opacity=".25" d="M128 392H704L744 560H112Z" />
        <rect x="112" y="382" width="576" height="178" rx="16" fill="#f4f5ff" />
        <path fill="#b9bdf0" d="M112 540h576v4q0 16-16 16H128q-16 0-16-16z" />
        {ROWS.map((row, r) =>
          [...row].map((key, i) => (
            <g
              key={key}
              className="key"
              data-down={down === key || undefined}
              transform={`translate(${132 + r * 27 + i * 54} ${396 + r * 48})`}
              onPointerDown={() => press(key)}
            >
              <rect width="48" height="42" rx="8" fill="#8f94dd" />
              <g className="cap">
                <rect width="48" height="36" rx="8" fill={down === key ? "#ffc531" : "#fff"} />
                <text x="24" y="25" textAnchor="middle" fontSize="19" fill="#1d1a33">
                  {key}
                </text>
              </g>
            </g>
          ))
        )}
      </Room>
    </div>
  );
}
