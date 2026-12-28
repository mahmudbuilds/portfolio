/** Stand-ins for the two projects that have no screenshot. */

export function FilesPanel() {
  return (
    <div className="panel files" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <i key={i} style={{ animationDelay: `${i * 0.11}s` }} />
      ))}
    </div>
  );
}

const WIDTHS = [92, 78, 96, 64, 88, 72, 90, 58];

export function PagePanel() {
  return (
    <div className="panel page" aria-hidden="true">
      <div>
        {[0, 1].map((column) => (
          <p key={column}>
            {WIDTHS.map((width, i) => (
              <i
                key={i}
                style={{ width: `${column ? WIDTHS[WIDTHS.length - 1 - i] : width}%`, animationDelay: `${(column * WIDTHS.length + i) * 0.26}s` }}
              />
            ))}
          </p>
        ))}
      </div>
    </div>
  );
}
