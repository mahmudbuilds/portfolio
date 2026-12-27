import { Astronaut } from "./Astronaut";

function Wheel({ cx }: { cx: number }) {
  return (
    <g>
      <circle cx={cx} cy="362" r="52" fill="#14110a" />
      <g className="danfo-wheel" style={{ transformOrigin: `${cx}px 362px` }}>
        <circle cx={cx} cy="362" r="31" fill="#dfe3e8" />
        <circle cx={cx} cy="362" r="11" fill="#14110a" />
        {[0, 72, 144, 216, 288].map((deg) => (
          <circle key={deg} cx={cx} cy="341" r="4.5" fill="#14110a" transform={`rotate(${deg} ${cx} 362)`} />
        ))}
      </g>
    </g>
  );
}

const HEADS = [
  { x: 142, skin: "#6b3f2a", top: "#e4572e" },
  { x: 262, skin: "#8a5234", top: "#2f6bff" },
  { x: 312, skin: "#55301f", top: "#0e7c66" },
  { x: 424, skin: "#754630", top: "#f4f1ea" },
  { x: 548, skin: "#5e3725", top: "#c2185b" },
];

/** Side view of a Lagos danfo, driving right, with the astronaut on the roof rack. */
export function DanfoBus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -140 800 560" className={className} aria-hidden="true">
      <defs>
        <clipPath id="danfo-body">
          <path d="M70 360 62 170q2-48 50-52l448-6q40 0 62 28l58 86q60 12 72 42 10 32 8 92Z" />
        </clipPath>
        <clipPath id="danfo-glass">
          <path d="M96 144h114v76H92v-66q0-8 4-10ZM224 144h126v76H224ZM364 144h114v76H364ZM492 144h70q22 0 36 20l38 56H492Z" />
        </clipPath>
      </defs>

      <ellipse cx="410" cy="410" rx="365" ry="9" fill="#000" opacity=".35" />

      <g className="danfo-body">
        {/* Roof rack and load */}
        <rect x="112" y="52" width="92" height="56" rx="8" fill="#c8402a" />
        <path d="M112 80h92M136 52v56M180 52v56" stroke="#8f2516" strokeWidth="6" />
        <path d="M146 52v-9h24v9" fill="none" stroke="#14110a" strokeWidth="6" />
        <rect x="210" y="66" width="104" height="42" rx="21" fill="#0e7c66" />
        <path d="M232 66v42M292 66v42" stroke="#f4f1ea" strokeWidth="7" />
        <path d="M100 106h482M118 106v14M250 106v14M400 106v14M560 106v14" stroke="#14110a" strokeWidth="8" strokeLinecap="round" />

        {/* Body: base, shade plane, light edge, livery */}
        <g clipPath="url(#danfo-body)">
          <path d="M0 90h800v300H0Z" fill="#ffc21a" />
          <path d="M0 336h800v60H0Z" fill="#dc9200" />
          <path d="M0 90h800v40H0Z" fill="#ffdc6b" />
          <path d="M0 238h800v13H0ZM0 323h800v13H0Z" fill="#14110a" />
          <path d="M357 128v232M485 128v232M224 251v72" stroke="#b87900" strokeWidth="3" fill="none" />
          <circle cx="190" cy="368" r="62" fill="#14110a" />
          <circle cx="628" cy="368" r="62" fill="#14110a" />
        </g>

        {/* Windows and passengers */}
        <g clipPath="url(#danfo-glass)">
          <path d="M80 130h580v100H80Z" fill="var(--glass)" className="scene-fill" />
          {HEADS.map((head) => (
            <g key={head.x}>
              <circle cx={head.x} cy="186" r="17" fill={head.skin} />
              <path d={`M${head.x - 30} 230q4-28 30-28t30 28Z`} fill={head.top} />
            </g>
          ))}
          <path d="M120 130h26l-44 100H70ZM410 130h34l-44 100h-34Z" fill="#fff" opacity=".28" />
        </g>

        <text x="92" y="298" textLength="470" lengthAdjust="spacingAndGlyphs" className="font-display" fontSize="54" fill="#14110a">
          MAHMUD TELLA
        </text>

        <path d="M372 268h22M500 268h22" stroke="#14110a" strokeWidth="7" strokeLinecap="round" />
        <path d="M640 206v-22h16v30Z" fill="#14110a" />
        <circle cx="736" cy="288" r="17" fill="#fff6d6" stroke="#14110a" strokeWidth="6" />
        <rect x="58" y="262" width="13" height="42" rx="5" fill="#e4311d" />
        <rect x="694" y="342" width="84" height="18" rx="9" fill="#14110a" />
        <rect x="48" y="342" width="70" height="18" rx="9" fill="#14110a" />
        <path d="M752 276 1120 220v150L752 302Z" fill="#fff2b0" className="danfo-beam" />

        {/* Astronaut, flipped to face the road ahead */}
        <Astronaut transform="translate(724 -224) scale(-.254 .254)" />
      </g>

      <Wheel cx={190} />
      <Wheel cx={628} />
    </svg>
  );
}
