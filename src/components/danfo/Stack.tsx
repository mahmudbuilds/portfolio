import { useState } from "react";
import { plainProjects, plainStackGroups, type StackTool } from "../../data/conceptsData";

const ALL = "Everything";

function isUsedIn(tool: StackTool, project: string) {
  return project === ALL || tool.usedIn.includes(project) || tool.usedIn === "All projects";
}

export function Stack() {
  const [project, setProject] = useState(ALL);

  return (
    <section id="stack" aria-labelledby="stack-title" className="bg-white scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <h2 id="stack-title" className="font-display leading-[1] text-[clamp(2.5rem,7.6vw,7.25rem)]">
          What I build with
        </h2>
        <p className="mt-6 text-lg sm:text-xl leading-snug text-ink-secondary max-w-[46ch]">
          Pick a project to see which tools went into it.
        </p>

        <div role="group" aria-label="Highlight tools by project" className="mt-8 flex flex-wrap gap-2">
          {[ALL, ...plainProjects.map((item) => item.title)].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={project === name}
              onClick={() => setProject(name)}
              className={`h-11 px-4 rounded-full font-semibold cursor-pointer transition-colors ${
                project === name ? "bg-sun-ink text-sun" : "bg-[#ecebe6] hover:bg-sun"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 space-y-14">
          {plainStackGroups.map((group) => (
            <div key={group.title} className="grid lg:grid-cols-12 gap-x-10 gap-y-6">
              <div className="lg:col-span-4">
                <h3 className="text-[clamp(1.5rem,2.4vw,2.1rem)] font-extrabold leading-[1.08] tracking-[-0.025em]">
                  {group.title}
                </h3>
                <p className="mt-2 text-ink-secondary max-w-[34ch]">{group.subtitle}</p>
              </div>
              <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
                {group.tools.map((tool) => {
                  const used = isUsedIn(tool, project);
                  return (
                    <li
                      key={tool.name}
                      className={`rounded-2xl p-5 transition-[background-color,opacity] duration-300 ${
                        !used ? "bg-[#f4f3ef] opacity-40" : project === ALL ? "bg-[#f4f3ef]" : "bg-sun"
                      }`}
                    >
                      <p className="text-xl font-bold tracking-[-0.015em]">{tool.name}</p>
                      <p className="mt-1.5 leading-snug">{tool.plainRole}</p>
                      <p className="mt-3 text-[15px] leading-snug text-ink-secondary">{tool.systemsNote}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
