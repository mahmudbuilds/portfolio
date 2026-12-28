import { useEffect, useRef, useState } from "react";
import { plainProjects, type PlainProject } from "../../data/conceptsData";
import { FilesPanel, PagePanel } from "./Panels";

const WORK: PlainProject["id"][] = ["rumi", "vesper", "resonance", "inventry", "flow-batch-automator", "resumind"];

/** A name whose letters roll in and out one after another. */
function Roll({ text }: { text: string }) {
  let n = 0;
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            <span className="roll">
              {[...word].map((letter, i) => (
                <i key={i} style={{ transitionDelay: `${n++ * 22}ms` }}>
                  {letter}
                </i>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </>
  );
}

/**
 * On a large screen the stage stays put and scrolling swaps the project on it.
 * On small screens, or with motion off, the projects are simply listed.
 */
export function Stage() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const measure = () => {
      frameId = 0;
      const box = ref.current!.getBoundingClientRect();
      const k = (-box.top / box.height) * WORK.length + 0.35;
      setActive(Math.max(0, Math.min(WORK.length - 1, Math.floor(k))));
    };
    const onScroll = () => {
      frameId ||= requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /** Tabbing to a link brings its project onto the stage. */
  const reveal = (i: number) => {
    if (i === active || getComputedStyle(ref.current!.firstElementChild!).position !== "sticky") return;
    const box = ref.current!.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + (box.height / WORK.length) * i, behavior: "instant" });
  };

  return (
    <div className="work" id="work" ref={ref}>
      <div className="stage">
        {WORK.map((id, i) => {
          const project = plainProjects.find((p) => p.id === id)!;
          return (
            <article
              key={id}
              id={id}
              data-state={i < active ? "before" : i > active ? "after" : "now"}
              onFocus={() => reveal(i)}
              style={{ zIndex: i }}
            >
              <h2>
                <Roll text={project.title} />
              </h2>
              <div className="screen">
                {project.screenshot ? (
                  <img src={`/projects/${id}.webp`} alt={project.screenshotAlt} width={1280} height={800} />
                ) : id === "resumind" ? (
                  <PagePanel />
                ) : (
                  <FilesPanel />
                )}
              </div>
              <div className="about-it">
                <p className="lead">{project.summary}</p>
                <p>{project.whatIBuilt}</p>
                <p>{project.tradeoff}</p>
                <p className="meta">
                  {project.category}, {project.dateLabel}. {project.tools.join(", ")}.
                </p>
                <p className="links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Open {project.title}
                    </a>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noreferrer">
                    Read the code
                  </a>
                </p>
              </div>
            </article>
          );
        })}
        <div className="ticks" aria-hidden="true">
          {WORK.map((id, i) => (
            <i key={id} data-on={i <= active || undefined} />
          ))}
        </div>
      </div>
    </div>
  );
}
