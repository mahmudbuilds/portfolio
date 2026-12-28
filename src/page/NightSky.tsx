/** x and y in percent of the opening screen, then size in px. */
const STARS: [number, number, number][] = [
  [57, 9, 3], [66, 21, 5], [71, 6, 3], [78, 33, 3], [83, 13, 4], [94, 29, 5],
  [97, 10, 3], [62, 40, 4], [92, 50, 3], [96, 68, 4], [55, 60, 3], [47, 73, 4],
  [34, 82, 3], [18, 76, 4], [5, 63, 3], [3, 20, 3], [26, 91, 4], [51, 85, 3],
];

/** Moon and stars around the astronaut. Only the dark theme shows them. */
export function NightSky() {
  return (
    <div className="night" aria-hidden="true">
      {STARS.map(([x, y, size], i) => (
        <i
          key={`${x}-${y}`}
          style={{ left: `${x}%`, top: `${y}%`, width: size, height: size, animationDelay: `${(i * 1.7) % 6}s` }}
        />
      ))}
      <svg viewBox="0 0 120 120">
        <path d="M78 12A50 50 0 1 0 108 78A42 42 0 0 1 78 12Z" />
        <circle cx="38" cy="58" r="7" />
        <circle cx="56" cy="88" r="4.5" />
      </svg>
    </div>
  );
}
