import { useEffect, useRef } from "react";
import { CopyEmail } from "../../components/danfo/CopyEmail";
import { SmoothScroll } from "../../components/shared/SmoothScroll";
import { plainBio, plainProjects, plainSkills, plainStory, type PlainProject } from "../../data/conceptsData";
import { Rise } from "../shared/Rise";
import { startField } from "./field";

const WORK: PlainProject["id"][] = ["rumi", "vesper", "resonance", "inventry", "flow-batch-automator", "resumind"];

function Project({ id }: { id: PlainProject["id"] }) {
  const project = plainProjects.find((p) => p.id === id)!;
  return (
    <section id={id} data-shape aria-labelledby={`${id}-title`}>
      <div className="text">
        <p className="meta">
          {project.category}, {project.dateLabel}
        </p>
        <h2 id={`${id}-title`}>
          <Rise text={project.title} />
        </h2>
        <p className="lead">{project.summary}</p>
        <p>{project.whatIBuilt}</p>
        <p>{project.tradeoff}</p>
        <p className="meta">{project.tools.join(", ")}</p>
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
        {project.screenshot && (
          <div className="shot">
            <img src={`/projects/${id}.webp`} alt={project.screenshotAlt} width={1280} height={800} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  );
}

export function ParticlesPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    // The @ shape is traced from the typeface, so that has to be there first.
    const ready = Promise.race([
      document.fonts.load('400 100px "Funnel Display"', "@"),
      new Promise((resolve) => window.setTimeout(resolve, 1500)),
    ]);
    ready.finally(() => {
      if (cancelled) return;
      try {
        stop = startField(canvasRef.current!);
      } catch {
        // No WebGL here. The page reads fine without the particles.
      }
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <SmoothScroll anchorOffset={0}>
      <a className="skip" href="#rumi">
        Skip to the work
      </a>
      <canvas ref={canvasRef} aria-hidden="true" />
      <header>
        <a href="#top">Mahmud Tella</a>
        <nav aria-label="Main">
          <a href="#rumi">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section data-shape className="opening">
          <div className="text">
            <h1>
              <Rise text={plainBio.headline} delay={150} />
            </h1>
            <p className="lead">{plainBio.intro}</p>
          </div>
        </section>
        {WORK.map((id) => (
          <Project key={id} id={id} />
        ))}
        <section id="about" data-shape aria-labelledby="about-title">
          <div className="text">
            <h2 id="about-title">
              <Rise text={plainStory.heading} />
            </h2>
            <p className="lead">{plainStory.lead}</p>
            {plainStory.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="meta">{plainSkills.flatMap((group) => group.items).join(", ")}</p>
            <dl>
              {plainStory.chapters.map((chapter) => (
                <div key={chapter.period}>
                  <dt>{chapter.period}</dt>
                  <dd>{chapter.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="contact" data-shape className="ending" aria-labelledby="contact-title">
          <div className="text">
            <h2 id="contact-title">
              <Rise text="Say hello" />
            </h2>
            <p className="lead">
              {plainBio.availability}, from {plainBio.location.replace(" · R", ", r")}. {plainBio.replyTime}.
            </p>
            <a className="email" href={`mailto:${plainBio.email}`}>
              {plainBio.email}
            </a>
            <p className="links">
              <CopyEmail>{(copied) => (copied ? "Copied" : "Copy the address")}</CopyEmail>
              <a href={plainBio.resumePdfUrl} target="_blank" rel="noreferrer">
                Resume (PDF)
              </a>
              <a href={plainBio.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={plainBio.twitter} target="_blank" rel="noreferrer">
                X
              </a>
            </p>
          </div>
        </section>
      </main>
    </SmoothScroll>
  );
}
