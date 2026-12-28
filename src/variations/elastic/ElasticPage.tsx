import { CopyEmail } from "../../components/danfo/CopyEmail";
import { SmoothScroll } from "../../components/shared/SmoothScroll";
import { plainBio, plainProjects, plainSkills, plainStory, type PlainProject } from "../../data/conceptsData";
import { Elastic } from "./Elastic";
import { Print } from "./Print";
import { useTallScreen } from "./useTallScreen";

/** Projects in page order, with each name broken into lines. */
const WORK: { id: PlainProject["id"]; lines: string[] }[] = [
  { id: "rumi", lines: ["Rumi"] },
  { id: "vesper", lines: ["Vesper"] },
  { id: "resonance", lines: ["Resonance"] },
  { id: "inventry", lines: ["Inventry"] },
  { id: "flow-batch-automator", lines: ["Flow Batch", "Automator"] },
  { id: "resumind", lines: ["ResuMind"] },
];

function Project({ id, lines }: (typeof WORK)[number]) {
  const project = plainProjects.find((p) => p.id === id)!;
  return (
    <section className="sheet" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>
        <Elastic lines={lines} />
      </h2>
      <div className="columns">
        {project.screenshot ? (
          <Print src={`/projects/${id}.webp`} alt={project.screenshotAlt} />
        ) : (
          <ul className="claims">
            {project.outcomes.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        )}
        <div className="text">
          <p className="lead">{project.summary}</p>
          <p>{project.whatIBuilt}</p>
          <p>{project.tradeoff}</p>
          <p className="small">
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
      </div>
    </section>
  );
}

export function ElasticPage() {
  const tall = useTallScreen();

  return (
    <SmoothScroll anchorOffset={0}>
      <a className="skip" href="#rumi">
        Skip to the work
      </a>
      <header className="sheet opening" id="top">
        <nav aria-label="Main">
          <a href="#rumi">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href={plainBio.resumePdfUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
        </nav>
        <h1>
          <Elastic
            key={String(tall)}
            label={plainBio.name}
            lines={tall ? ["Mah", "mud", "Tel", "la"] : ["Mahmud", "Tella"]}
          />
        </h1>
        <div className="intro">
          <p className="headline">{plainBio.headline}</p>
          <p className="lead">{plainBio.intro}</p>
        </div>
      </header>
      <main>
        {WORK.map((item) => (
          <Project key={item.id} {...item} />
        ))}
        <section className="sheet" id="about" aria-labelledby="about-title">
          <h2 id="about-title">
            <Elastic lines={["About me"]} />
          </h2>
          <div className="columns">
            <ul className="claims">
              {plainStory.chapters.map((chapter) => (
                <li key={chapter.period}>
                  <strong>{chapter.period}</strong>
                  {chapter.detail}
                </li>
              ))}
            </ul>
            <div className="text">
              <p className="lead">{plainStory.lead}</p>
              {plainStory.paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <p className="small">{plainSkills.flatMap((group) => group.items).join(", ")}.</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="sheet" id="contact">
        <h2>
          <a className="hello" href={`mailto:${plainBio.email}`}>
            <Elastic lines={["Say hello"]} />
          </a>
        </h2>
        <div className="intro">
          <a className="headline" href={`mailto:${plainBio.email}`}>
            {plainBio.email}
          </a>
          <div className="text">
            <p className="lead">
              {plainBio.availability}, from {plainBio.location.replace(" · R", ", r")}. {plainBio.replyTime}.
            </p>
            <p className="links">
              <CopyEmail>{(copied) => (copied ? "Copied" : "Copy the address")}</CopyEmail>
              <a href={plainBio.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={plainBio.twitter} target="_blank" rel="noreferrer">
                X
              </a>
            </p>
          </div>
        </div>
      </footer>
    </SmoothScroll>
  );
}
