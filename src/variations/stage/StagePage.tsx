import type { CSSProperties } from "react";
import { CopyEmail } from "../../components/danfo/CopyEmail";
import { SmoothScroll } from "../../components/shared/SmoothScroll";
import { plainBio, plainSkills, plainStory } from "../../data/conceptsData";
import { Rise } from "../shared/Rise";
import { Ink } from "./Ink";
import { Stage } from "./Stage";
import { Trail } from "./Trail";

export function StagePage() {
  return (
    <SmoothScroll anchorOffset={0}>
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <header>
        <a href="#top">Mahmud Tella</a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section className="opening" id="top">
          <Trail />
          <h1>
            <Rise text={plainBio.headline} delay={100} />
          </h1>
          <p className="lead">{plainBio.intro}</p>
        </section>
        <Stage />
        <section className="about" id="about">
          <h2 className="sr">{plainStory.heading}</h2>
          <Ink text={plainStory.lead} />
          <div className="story">
            {plainStory.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p className="meta">{plainSkills.flatMap((group) => group.items).join(", ")}</p>
          </div>
          <dl>
            {plainStory.chapters.map((chapter) => (
              <div key={chapter.period}>
                <dt>
                  <Rise text={chapter.period} />
                </dt>
                <dd>{chapter.detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer id="contact">
        <p className="lead">
          {plainBio.availability}, from {plainBio.location.replace(" · R", ", r")}. {plainBio.replyTime}.
        </p>
        <a className="email" href={`mailto:${plainBio.email}`} aria-label={plainBio.email}>
          {[...plainBio.email].map((letter, i) => (
            <span key={i} data-letter={letter} style={{ "--i": i } as CSSProperties}>
              {letter}
            </span>
          ))}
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
