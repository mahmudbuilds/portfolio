import { useState } from "react";
import { plainProjects, plainStackGroups, type PlainProject } from "../../data/conceptsData";
import { worlds } from "../worlds";

type Point = [number, number];

interface Star {
  /** Position on the wide chart (1000 × 540) and on the tall one (400 × 640). */
  wide: Point;
  tall: Point;
  /** Entry in plainStackGroups that explains this tool. */
  note?: string;
}

const STARS: Record<string, Star> = {
  TypeScript: { wide: [520, 245], tall: [205, 262], note: "TypeScript" },
  "Next.js": { wide: [395, 160], tall: [105, 205], note: "Next.js" },
  Convex: { wide: [292, 282], tall: [58, 305], note: "Convex" },
  Clerk: { wide: [212, 142], tall: [48, 118], note: "Sign-in & Permissions" },
  Payments: { wide: [118, 292], tall: [138, 352] },
  "Inworld TTS": { wide: [78, 72], tall: [140, 48] },
  "React 19": { wide: [640, 138], tall: [285, 185], note: "React 19" },
  "Tailwind CSS": { wide: [765, 70], tall: [345, 112], note: "Tailwind CSS & Motion" },
  Motion: { wide: [905, 128], tall: [262, 48], note: "Tailwind CSS & Motion" },
  Python: { wide: [432, 392], tall: [118, 428], note: "Python & Django REST" },
  "Django REST": { wide: [302, 446], tall: [55, 500], note: "Python & Django REST" },
  PostgreSQL: { wide: [160, 416], tall: [122, 582], note: "PostgreSQL" },
  "React Router 7": { wide: [640, 336], tall: [268, 335] },
  Vite: { wide: [700, 448], tall: [352, 296] },
  "PDF Reader": { wide: [560, 484], tall: [342, 392], note: "Local Storage & PDF Tools" },
  JavaScript: { wide: [806, 236], tall: [222, 446] },
  "Chrome Extension": { wide: [918, 322], tall: [322, 478], note: "Chrome Extensions" },
  "Local Folders": { wide: [872, 444], tall: [328, 584] },
  "Browser Storage": { wide: [776, 372], tall: [222, 552], note: "Local Storage & PDF Tools" },
};

const LINES: Record<PlainProject["id"], [string, string][]> = {
  rumi: [["Clerk", "Payments"], ["Payments", "Convex"], ["Convex", "Next.js"], ["Next.js", "TypeScript"]],
  vesper: [["Motion", "Tailwind CSS"], ["Tailwind CSS", "React 19"], ["React 19", "TypeScript"]],
  resonance: [["Inworld TTS", "Clerk"], ["Clerk", "Next.js"], ["Clerk", "Convex"], ["Convex", "TypeScript"]],
  inventry: [["PostgreSQL", "Django REST"], ["Django REST", "Python"], ["Python", "TypeScript"], ["Python", "Next.js"]],
  resumind: [["PDF Reader", "Vite"], ["Vite", "React Router 7"], ["React Router 7", "TypeScript"]],
  "flow-batch-automator": [
    ["JavaScript", "Chrome Extension"],
    ["Chrome Extension", "Local Folders"],
    ["Local Folders", "Browser Storage"],
    ["Browser Storage", "JavaScript"],
  ],
};

const allNotes = plainStackGroups.flatMap((g) => g.tools);
const usersOf = (tool: string) => plainProjects.filter((p) => p.tools.includes(tool));

type Selection = { type: "project" | "tool"; id: string } | null;

function isLit(projectId: string, selection: Selection): boolean {
  if (!selection) return true;
  if (selection.type === "project") return selection.id === projectId;
  return usersOf(selection.id).some((p) => p.id === projectId);
}

function Chart({
  layout,
  selection,
  onSelect,
  className,
}: {
  layout: "wide" | "tall";
  selection: Selection;
  onSelect: (s: Selection) => void;
  className: string;
}) {
  const wide = layout === "wide";
  return (
    <svg
      viewBox={wide ? "0 0 1000 540" : "0 0 400 640"}
      role="img"
      aria-label="Star chart of the tools behind each project. The same information is in the list that follows."
      className={className}
    >
      {plainProjects.map((project, i) => {
        const lit = isLit(project.id, selection);
        return (
          <g
            key={project.id}
            stroke={worlds[i].accent}
            strokeWidth={lit && selection ? 2 : 1.2}
            strokeOpacity={lit ? (selection ? 0.95 : 0.5) : 0.1}
            style={{ transition: "stroke-opacity 250ms ease" }}
          >
            {LINES[project.id].map(([a, b]) => {
              const [x1, y1] = STARS[a][layout];
              const [x2, y2] = STARS[b][layout];
              return <line key={a + b} x1={x1} y1={y1} x2={x2} y2={y2} />;
            })}
          </g>
        );
      })}
      {Object.entries(STARS).map(([tool, star]) => {
        const users = usersOf(tool);
        const lit =
          !selection ||
          (selection.type === "tool" ? selection.id === tool : users.some((p) => p.id === selection.id));
        const [x, y] = star[layout];
        const r = 2.4 + users.length * 1.3;
        return (
          <g
            key={tool}
            opacity={lit ? 1 : 0.3}
            onPointerEnter={(e) => e.pointerType === "mouse" && onSelect({ type: "tool", id: tool })}
            onPointerLeave={(e) => e.pointerType === "mouse" && onSelect(null)}
            onClick={() => onSelect({ type: "tool", id: tool })}
            style={{ transition: "opacity 250ms ease", cursor: "pointer" }}
          >
            <circle cx={x} cy={y} r={26} fill="transparent" />
            <circle cx={x} cy={y} r={r * 2.6} fill="#f3ede2" opacity={0.1} />
            <circle cx={x} cy={y} r={r} fill="#ffffff" />
            <text
              x={x}
              y={y + r + 17}
              textAnchor="middle"
              fill="#f3ede2"
              stroke="#04050a"
              strokeWidth={4}
              paintOrder="stroke"
              fontSize={wide ? 15 : 13.5}
              fontWeight={600}
            >
              {tool}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function describe(selection: Selection): string {
  if (!selection) return "Pick a project to trace its constellation, or a star to see what I use it for.";
  if (selection.type === "project") {
    const p = plainProjects.find((x) => x.id === selection.id);
    return p ? `${p.title} is built with ${p.tools.join(", ")}.` : "";
  }
  const note = allNotes.find((t) => t.name === STARS[selection.id].note);
  const used = `Used in ${usersOf(selection.id).map((p) => p.title).join(", ")}.`;
  return note ? `${selection.id}: ${note.plainRole} ${used}` : `${selection.id}. ${used}`;
}

export function StarChart() {
  const [selection, setSelection] = useState<Selection>(null);

  return (
    <section id="stack" data-stop="stack" aria-labelledby="stack-title" className="relative px-5 py-28 sm:px-10">
      <div className="stop-content mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="stack-title" className="display text-shade text-[clamp(2.1rem,5.6vw,5.6rem)]">
            Star chart
          </h2>
          <p className="text-shade max-w-[44ch] text-lg leading-relaxed text-dust">
            Every star is a tool I work with, and it grows with the number of projects using it. The lines join the tools
            in one project.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {plainProjects.map((p, i) => {
            const on = selection?.type === "project" && selection.id === p.id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => setSelection(on ? null : { type: "project", id: p.id })}
                className="button button-line"
                style={on ? { backgroundColor: worlds[i].accent, color: "#04050a", borderColor: worlds[i].accent } : { color: worlds[i].accent }}
              >
                {p.title}
              </button>
            );
          })}
        </div>

        <Chart layout="wide" selection={selection} onSelect={setSelection} className="mt-4 hidden w-full md:block" />
        <Chart layout="tall" selection={selection} onSelect={setSelection} className="mt-4 w-full md:hidden" />

        <p aria-live="polite" className="text-shade mx-auto min-h-[5.5rem] max-w-[62ch] text-center text-lg leading-relaxed">
          {describe(selection)}
        </p>

        <ul className="sr-only">
          {Object.keys(STARS).map((tool) => (
            <li key={tool}>{describe({ type: "tool", id: tool })}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
