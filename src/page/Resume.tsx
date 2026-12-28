import { useEffect, useRef, type MouseEvent } from "react";
import { plainBio } from "../data/conceptsData";
import { resumeData } from "../data/resumeData";
import type { ResumeLink as Link } from "../types";
import "./resume.css";

function Links({ links }: { links: Link[] }) {
  return (
    <span className="cv-links">
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
          {link.label}
        </a>
      ))}
    </span>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** The resume, readable on the page. The browser's own dialog handles focus and Escape. */
export function Resume({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    } else if (!open && dialog.open) dialog.close();
  }, [open]);

  const { name, location, contacts, education, projects, experience, skills } = resumeData;

  return (
    <dialog
      ref={ref}
      className="cv"
      aria-labelledby="cv-title"
      data-lenis-prevent
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="cv-sheet">
        <div className="cv-bar">
          <p>Resume</p>
          <a href={plainBio.resumePdfUrl} download>
            Download PDF
          </a>
          <button type="button" className="cv-print" onClick={() => window.print()}>
            Print
          </button>
          <button type="button" onClick={onClose}>
            Close
          </button>
        </div>
        <article>
          <header>
            <h2 id="cv-title">{name}</h2>
            <p>{location}</p>
            <Links links={contacts} />
          </header>
          <section>
            <h3>Experience</h3>
            {experience.map((job) => (
              <div className="cv-item" key={job.role + job.dates}>
                <h4>{job.role}</h4>
                <p className="cv-side">{job.dates}</p>
                <p className="cv-sub">
                  {job.organization}, {job.location}
                </p>
                <Bullets items={job.bullets} />
              </div>
            ))}
          </section>
          <section>
            <h3>Projects</h3>
            {projects.map((project) => (
              <div className="cv-item" key={project.name}>
                <h4>{project.name}</h4>
                <p className="cv-side">
                  <Links links={project.links} />
                </p>
                <p className="cv-sub">{project.stack}</p>
                <Bullets items={project.bullets} />
              </div>
            ))}
          </section>
          <section>
            <h3>Education</h3>
            {education.map((school) => (
              <div className="cv-item" key={school.institution}>
                <h4>{school.institution}</h4>
                <p className="cv-side">{school.dates}</p>
                <p className="cv-sub">
                  {school.degree}, {school.location}
                </p>
              </div>
            ))}
          </section>
          <section>
            <h3>Skills</h3>
            <div className="cv-item">
              {skills.map((group) => (
                <p className="cv-skills" key={group.category}>
                  <strong>{group.category}</strong> {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>
    </dialog>
  );
}

/** Link props that open the viewer, while new-tab clicks still get the PDF. */
export const resumeLink = (open: () => void) => ({
  href: plainBio.resumePdfUrl,
  onClick: (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    open();
  },
});
