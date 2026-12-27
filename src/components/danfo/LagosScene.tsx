/** x, width, height, and an optional window grid for each mid-rise block. */
const BLOCKS: [number, number, number][] = [
  [0, 74, 120], [250, 88, 210], [346, 62, 150], [700, 70, 250], [776, 96, 170],
  [1010, 84, 285], [1100, 70, 190], [1420, 92, 225], [1518, 82, 140],
];

const FAR: [number, number, number][] = [
  [30, 60, 170], [110, 46, 230], [175, 80, 140], [300, 54, 290], [372, 90, 180], [500, 50, 240],
  [570, 76, 150], [690, 60, 310], [770, 96, 190], [900, 48, 260], [980, 90, 170], [1110, 58, 330],
  [1190, 84, 210], [1310, 50, 270], [1380, 92, 160], [1500, 60, 230],
];

const HOUSES = [84, 160, 420, 498, 884, 948, 1180, 1262, 1340];

const ground = 400;

function FarCity() {
  return (
    <svg viewBox="0 0 1600 400" preserveAspectRatio="none" className="scene-tile" aria-hidden="true">
      <g fill="var(--far)">
        {FAR.map(([x, w, h]) => (
          <path key={x} d={`M${x} ${ground}v${-h}h${w}v${h}Z`} />
        ))}
        <path d="M0 340h1600v60H0Z" />
      </g>
    </svg>
  );
}

function NearCity() {
  return (
    <svg viewBox="0 0 1600 400" preserveAspectRatio="none" className="scene-tile" aria-hidden="true">
      {BLOCKS.map(([x, w, h]) => (
        <g key={x}>
          <path d={`M${x} ${ground}v${-h}h${w}v${h}Z`} fill="var(--mid)" />
          <path d={`M${x} ${ground}v${-h}h${w * 0.34}v${h}Z`} fill="var(--shade)" />
          {Array.from({ length: Math.floor((h - 40) / 26) }, (_, row) => (
            <path
              key={row}
              d={`M${x + w * 0.44} ${ground - h + 18 + row * 26}h${w * 0.46}`}
              stroke="var(--window)"
              strokeWidth="9"
              strokeDasharray={row % 3 === 1 ? "9 14" : "14 7"}
            />
          ))}
        </g>
      ))}

      {/* Round tower with a spire, after NECOM House */}
      <path d="M612 400V120q28-18 56 0v280Z" fill="var(--mid)" />
      <path d="M612 400V120q10-7 20-10v290Z" fill="var(--shade)" />
      <path d="M640 110V30" stroke="var(--shade)" strokeWidth="6" />
      <path d="M612 160h56M612 200h56M612 240h56M612 280h56" stroke="var(--window)" strokeWidth="7" />

      {/* National Theatre: the peaked-cap roof */}
      <path d="M1160 400q-6-84 24-104 100-46 214 0 30 20 24 104Z" fill="var(--mid)" />
      <path d="M1150 312q142-104 290 0l-14 22q-130-52-262 0Z" fill="var(--shade)" />
      <path d="M1196 350h200" stroke="var(--window)" strokeWidth="16" strokeDasharray="12 10" />

      {/* Low houses with rust roofs */}
      {HOUSES.map((x, i) => (
        <g key={x}>
          <path d={`M${x} 400v-52h72v52Z`} fill="var(--wall)" />
          <path d={`M${x - 8} 350 ${x + 14} ${318 - (i % 3) * 6}h46l20 32Z`} fill="var(--roof)" />
          <path d={`M${x + 12} 366h14v16h-14ZM${x + 44} 366h14v16h-14Z`} fill="var(--window)" />
        </g>
      ))}

      {/* Palms */}
      {[236, 566, 870, 1150, 1500].map((x, i) => (
        <g key={x} transform={`translate(${x} ${400 - (i % 2) * 6})`}>
          <path d="M0 0q-4-60 8-118" stroke="var(--shade)" strokeWidth="8" fill="none" />
          <path
            d="M8-118q-40-26-62 6 34-10 62-6-34 6-40 40 22-26 40-40 6 26 26 42 0-28-26-42 40-10 60 14-14-38-60-14-8-34-40-38 26 14 40 38 6-28 34-34-26-2-34 34Z"
            fill="var(--palm)"
          />
        </g>
      ))}
    </svg>
  );
}

/** Sky, sun, drifting skyline, and lagoon. Colours come from `data-sky` on an ancestor. */
export function LagosScene() {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-[84px] sm:bottom-[104px] overflow-hidden scene-sky">
      <div className="scene-stars" />
      <div className="scene-sun" />
      <div className="scene-strip scene-strip--far">
        <FarCity />
        <FarCity />
      </div>
      <div className="scene-strip scene-strip--near">
        <NearCity />
        <NearCity />
      </div>
      <div className="scene-lagoon">
        <svg viewBox="0 0 1600 120" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <g stroke="var(--glint)" strokeWidth="4" strokeLinecap="round">
            <path d="M80 26h120M320 48h70M520 22h160M820 54h90M1010 28h130M1240 50h180M1460 24h80" />
            <path d="M180 78h60M620 84h120M960 88h60M1330 86h90" opacity=".6" />
          </g>
        </svg>
      </div>
    </div>
  );
}
