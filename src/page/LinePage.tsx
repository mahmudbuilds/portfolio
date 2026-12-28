import { useEffect, useRef, useState, type ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { CopyEmail } from "./CopyEmail";
import { plainBio, plainProjects, plainSkills, plainStory, type PlainProject } from "../data/conceptsData";
import type { FigureName } from "./figures";
import { NightSky } from "./NightSky";
import { ThemeCord } from "./ThemeCord";
import { Resume } from "./Resume";
import { resumeLink } from "./resumeLink";
import { startThread } from "./thread";
import { useHeaderHide } from "./useHeaderHide";

/** What each drawing shows, in the order the line reaches them. */
const STOPS: { id: PlainProject["id"]; caption: string; touch?: string }[] = [
  { id: "rumi", caption: "Three flatmates, one electricity bill. It pays itself when the pot is full." },
  { id: "vesper", caption: "Press any key.", touch: "Tap the key." },
  { id: "resonance", caption: "Move across the voice to make it louder." },
  { id: "inventry", caption: "Two orders arrive together. There is one item left." },
  { id: "flow-batch-automator", caption: "Files save to the folder one after another, with no pop-ups." },
  { id: "resumind", caption: "It reads down the left column first, then the right." },
];

function FigureBand({ name, children }: { name: FigureName; children?: ReactNode }) {
  return (
    <div className="figure" data-figure={name}>
      {children}
    </div>
  );
}

function Project({ id, caption, touch }: (typeof STOPS)[number]) {
  const project = plainProjects.find((p) => p.id === id)!;
  return (
    <section className="project" id={id} aria-labelledby={`${id}-title`}>
      <FigureBand name={id}>
        <p className="caption">
          <span className={touch && "for-keys"}>{caption}</span>
          {touch && <span className="for-touch">{touch}</span>}
        </p>
      </FigureBand>
      <div className="wrap project-grid">
        <div className="project-head">
          <h2 id={`${id}-title`}>{project.title}</h2>
          <p className="meta">
            {project.category}, {project.dateLabel}
          </p>
        </div>
        <div className="project-text">
          <p className="lead">{project.summary}</p>
          <div className="notes">
            <h3>What I built</h3>
            <p>{project.whatIBuilt}</p>
            <h3>The trade-off</h3>
            <p>{project.tradeoff}</p>
          </div>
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
        </div>
        {project.screenshot ? (
          <a
            className="shot"
            href={project.liveUrl ?? project.githubUrl}
            target="_blank"
            rel="noreferrer"
            tabIndex={-1}
            aria-hidden="true"
          >
            <img src={`/projects/${id}.webp`} alt="" width={1280} height={800} loading="lazy" />
          </a>
        ) : (
          <ul className="facts">
            {project.outcomes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export function LinePage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const headerHidden = useHeaderHide();
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = resumeLink(() => setResumeOpen(true));

  useEffect(() => {
    let stop: (() => void) | undefined;
    let cancelled = false;
    // Text on the line is measured, so the typeface has to be there first.
    const ready = Promise.race([
      document.fonts.load('500 20px "Rethink Sans"'),
      new Promise((resolve) => window.setTimeout(resolve, 1200)),
    ]);
    ready.finally(() => {
      if (!cancelled) stop = startThread(pageRef.current!, svgRef.current!);
    });
    return () => {
      cancelled = true;
      stop?.();
    };
  }, []);

  return (
    <SmoothScroll paused={resumeOpen}>
      <a className="skip" href="#rumi">
        Skip to the work
      </a>
      <div className="page" ref={pageRef}>
        <svg ref={svgRef} className="thread" aria-hidden="true" />
        <header className="top" data-hidden={headerHidden || undefined}>
          <div className="wrap top-row">
            <a href="#top" className="name">
              Mahmud Tella
            </a>
            <nav aria-label="Main">
              <a href="#rumi">Work</a>
              <a href="#about" className="nav-about">
                About
              </a>
              <a href="#contact">Contact</a>
              <a {...openResume}>Resume</a>
            </nav>
            <ThemeCord />
          </div>
        </header>
        <main id="top">
          <section className="hero">
            <NightSky />
            <div className="wrap">
              <h1>{plainBio.headline}</h1>
              <p className="lead">{plainBio.intro}</p>
            </div>
            <FigureBand name="hero" />
          </section>
          {STOPS.map((stop) => (
            <Project key={stop.id} {...stop} />
          ))}
          <section id="about" className="project" aria-labelledby="about-title">
            <FigureBand name="tools" />
            <div className="wrap project-grid">
              <div className="project-head">
                <h2 id="about-title">{plainStory.heading}</h2>
              </div>
              <div className="project-text">
                <p className="lead">{plainStory.lead}</p>
                {plainStory.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                <p className="meta">{plainSkills.flatMap((group) => group.items).join(", ")}</p>
              </div>
              <dl className="years">
                {plainStory.chapters.map((chapter) => (
                  <div key={chapter.period}>
                    <dt>{chapter.period}</dt>
                    <dd>{chapter.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </main>
        <footer id="contact" className="contact">
          <div className="wrap">
            <p className="lead">
              {plainBio.availability}, from {plainBio.location.replace(" · R", ", r")}. {plainBio.replyTime}.
            </p>
            <a className="email" href={`mailto:${plainBio.email}`}>
              {plainBio.email}
            </a>
          </div>
          <FigureBand name="end" />
          <p className="wrap links">
            <CopyEmail className="plain">{(copied) => (copied ? "Copied" : "Copy the address")}</CopyEmail>
            <a {...openResume}>Resume</a>
            <a href={plainBio.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={plainBio.twitter} target="_blank" rel="noreferrer">
              X
            </a>
          </p>
        </footer>
      </div>
      <Resume open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </SmoothScroll>
  );
}
