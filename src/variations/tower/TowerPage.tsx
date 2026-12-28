import { useState, type CSSProperties } from "react";
import { CopyEmail } from "../../components/danfo/CopyEmail";
import { SmoothScroll } from "../../components/shared/SmoothScroll";
import { plainBio, plainSkills, plainStory } from "../../data/conceptsData";
import { FLOORS, type Floor } from "./floors";
import { Lift } from "./Lift";
import { Rooftop } from "./Rooftop";
import { Lobby } from "./rooms/Lobby";

function Cloud({ style }: { style: CSSProperties }) {
  return (
    <svg className="cloud" viewBox="0 0 270 100" style={style} aria-hidden="true">
      <path d="M36 100a34 34 0 0 1-4-67A50 50 0 0 1 122 22a42 42 0 0 1 72 18 31 31 0 0 1 40 60Z" />
    </svg>
  );
}

function ProjectFloor({ id, level, project, Room }: Floor) {
  return (
    <section className="floor" id={id} data-level={level} aria-labelledby={`${id}-title`}>
      <div className="scene" data-number={level}>{Room && <Room />}</div>
      <div className="wall">
        <p className="floor-name">
          Floor {level}. {project.category}, {project.dateLabel}
        </p>
        <h2 id={`${id}-title`}>{project.title}</h2>
        <p className="lead">{project.summary}</p>
        <p>{project.whatIBuilt}</p>
        <p>{project.tradeoff}</p>
        <p className="tools">{project.tools.join(", ")}</p>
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
          <img
            className="frame"
            src={`/projects/${id}.webp`}
            alt={project.screenshotAlt}
            width={1280}
            height={800}
            loading="lazy"
          />
        )}
      </div>
    </section>
  );
}

export function TowerPage() {
  const [level, setLevel] = useState(FLOORS[0].level);

  return (
    <SmoothScroll anchorOffset={0}>
      <a className="skip" href="#rumi">
        Skip to the work
      </a>
      <header className="sky" id="top">
        <div className="top">
          <a href="#top" className="name">
            Mahmud Tella
          </a>
          <nav aria-label="Main">
            <a href="#rumi">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="pitch">
          <h1>{plainBio.headline}</h1>
          <p className="lead">{plainBio.intro}</p>
        </div>
        <i className="sun" aria-hidden="true" />
        <Cloud style={{ right: "26%", top: "12%" }} />
        <Cloud style={{ right: "3%", top: "33%", animationDelay: "-14s" }} />
        <Rooftop />
        <i className="winding" aria-hidden="true" />
      </header>
      <main className="tower">
        <Lift level={level} onLevel={setLevel} />
        {FLOORS.map((floor) => (
          <ProjectFloor key={floor.id} {...floor} />
        ))}
        <section className="floor" id="about" data-level="G" aria-labelledby="about-title">
          <div className="scene" data-number="G">
            <Lobby />
          </div>
          <div className="wall">
            <p className="floor-name">Ground floor</p>
            <h2 id="about-title">{plainStory.heading}</h2>
            <p className="lead">{plainStory.lead}</p>
            {plainStory.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="tools">{plainSkills.flatMap((group) => group.items).join(", ")}</p>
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
      </main>
      <nav className="panel" aria-label="Floors">
        {[...FLOORS.map((f) => ({ id: f.id as string, level: f.level, title: f.project.title })), { id: "about", level: "G", title: "About" }].map(
          (stop) => (
            <a
              key={stop.id}
              href={`#${stop.id}`}
              aria-label={stop.title}
              title={stop.title}
              aria-current={stop.level === level ? "location" : undefined}
            >
              {stop.level}
            </a>
          )
        )}
      </nav>
      <footer className="street" id="contact">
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
      </footer>
    </SmoothScroll>
  );
}
