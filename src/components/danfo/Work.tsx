import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";
import { EDITORIAL_EASE } from "../../utils/motion";
import { ProjectPreviewFrame } from "../shared/ProjectPreviewFrame";

/** Each stop takes its field colour from the product's own screens. */
const FIELDS: Record<PlainProject["id"], { field: string; dark: boolean }> = {
  rumi: { field: "#1b4965", dark: true },
  vesper: { field: "#1f5fe0", dark: true },
  resonance: { field: "#dccfe8", dark: false },
  inventry: { field: "#4b1534", dark: true },
  resumind: { field: "#ff7a4d", dark: false },
  "flow-batch-automator": { field: "#a9dcc9", dark: false },
};

const wide = plainProjects.filter((project) => project.featured);
const compact = plainProjects.filter((project) => !project.featured);

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="bg-white scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid lg:grid-cols-[1fr_auto] gap-x-10 gap-y-6 items-end">
        <h2 id="work-title" className="font-display leading-[1] text-[clamp(2.5rem,7.6vw,7.25rem)]">
          Selected work
        </h2>
        <p className="text-lg sm:text-xl leading-snug max-w-[32ch] text-ink-secondary">
          Six products I designed and built, from the database rules to the last button.
        </p>
      </div>

      {wide.map((project, index) => (
        <WideStop key={project.id} project={project} flip={index % 2 === 1} />
      ))}
      <div className="grid lg:grid-cols-2">
        {compact.map((project) => (
          <CompactStop key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

function fieldProps({ id }: PlainProject) {
  const { field, dark } = FIELDS[id];
  return { style: { backgroundColor: field }, className: dark ? "text-white" : "text-sun-ink" };
}

function WideStop({ project, flip }: { project: PlainProject; flip: boolean }) {
  const field = fieldProps(project);
  return (
    <article id={`project-${project.id}`} style={field.style} className={`${field.className} scroll-mt-16 overflow-hidden`}>
      <div className="grid lg:grid-cols-12 lg:min-h-[640px]">
        <div
          className={`lg:col-span-5 flex flex-col justify-center px-5 sm:px-8 lg:px-12 pt-14 pb-10 lg:py-16 ${
            flip ? "lg:order-2" : "2xl:pl-[max(3rem,calc((100vw-1440px)/2+3rem))]"
          }`}
        >
          <StopCopy project={project} titleClass="text-[clamp(2.4rem,5vw,4.9rem)]" />
        </div>
        <motion.div
          initial={{ y: 70 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: EDITORIAL_EASE }}
          className={`lg:col-span-7 relative min-w-0 self-end ${flip ? "pr-5 sm:pr-8 lg:pr-0" : "pl-5 sm:pl-8 lg:pl-0"}`}
        >
          <ProjectPreviewFrame
            project={project}
            frameless
            className={`aspect-[16/10] w-full ${flip ? "rounded-tr-3xl" : "rounded-tl-3xl"}`}
          />
        </motion.div>
      </div>
      <HowItWorks project={project} />
    </article>
  );
}

function CompactStop({ project }: { project: PlainProject }) {
  const field = fieldProps(project);
  return (
    <article
      id={`project-${project.id}`}
      style={field.style}
      className={`${field.className} scroll-mt-16 flex flex-col min-w-0`}
    >
      <div className="flex-1 flex flex-col gap-10 px-5 sm:px-8 lg:px-12 pt-14 pb-12">
        <ProjectPreviewFrame project={project} className="aspect-[4/3] sm:aspect-[16/9] w-full" />
        <div className="flex-1">
          <StopCopy project={project} titleClass="text-[clamp(2rem,3.2vw,3.2rem)]" />
        </div>
      </div>
      <HowItWorks project={project} />
    </article>
  );
}

function StopCopy({ project, titleClass }: { project: PlainProject; titleClass: string }) {
  return (
    <>
      <h3 className={`font-display leading-[1.02] break-words ${titleClass}`}>{project.title}</h3>
      <p className="mt-5 text-lg sm:text-xl leading-snug font-medium max-w-[44ch]">{project.summary}</p>
      <p className="mt-5 text-base opacity-85">Built with {project.tools.join(", ")}</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-base font-semibold">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="inline-flex items-center gap-2 h-12 px-5 rounded-full bg-sun text-sun-ink hover:bg-white transition-colors"
          >
            Open the app
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source code`}
          className="inline-flex items-center h-12 underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          Source code
        </a>
      </div>
    </>
  );
}

/** Full-width drawer with the problem, the build, the trade-off, and the main steps. */
function HowItWorks({ project }: { project: PlainProject }) {
  const [open, setOpen] = useState(false);
  const panelId = `how-${project.id}`;
  const Icon = open ? Minus : Plus;
  const story = [
    ["The problem", project.problem],
    ["What I built", project.whatIBuilt],
    ["The trade-off", project.tradeoff],
  ];

  return (
    <div className="bg-black/15">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="w-full min-h-16 px-5 sm:px-8 lg:px-12 cursor-pointer hover:bg-black/10 transition-colors"
      >
        <span className="max-w-[1344px] mx-auto flex items-center justify-between gap-4 text-lg font-semibold">
          How {project.title} works
          <Icon className="w-6 h-6 shrink-0" aria-hidden="true" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-6 pb-12 space-y-10">
              <dl className={`grid gap-8 ${project.featured ? "md:grid-cols-3" : ""}`}>
                {story.map(([term, detail]) => (
                  <div key={term}>
                    <dt className="text-xl font-bold">{term}</dt>
                    <dd className="mt-2 leading-relaxed max-w-[48ch]">{detail}</dd>
                  </div>
                ))}
              </dl>
              <ol className={`grid gap-px rounded-2xl overflow-hidden ${project.featured ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"}`}>
                {project.nodes.map((node) => (
                  <li key={node.id} className="bg-white text-sun-ink p-5">
                    <p className="text-lg font-bold leading-tight">{node.title}</p>
                    <p className="mt-2 leading-snug text-ink-secondary">{node.shortNote}</p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
