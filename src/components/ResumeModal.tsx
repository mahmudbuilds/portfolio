import { Fragment, useState, useEffect, useRef } from "react";
import { X, Printer, Copy, Check, Download } from "lucide-react";
import { developerBio } from "../data/portfolioData";
import { resumeData } from "../data/resumeData";
import { copyToClipboard } from "../utils/clipboard";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = async () => {
    const contactLine = [
      resumeData.location,
      ...resumeData.contacts.map((c) => `${c.label} (${c.href})`),
    ].join(" | ");

    const educationMd = resumeData.education
      .map(
        (ed) =>
          `### ${ed.institution} — ${ed.location}\n*${ed.degree}* (${ed.dates})`
      )
      .join("\n\n");

    const projectsMd = resumeData.projects
      .map((p) => {
        const links = p.links.map((l) => `[${l.label}](${l.href})`).join(" | ");
        const bullets = p.bullets.map((b) => `- ${b}`).join("\n");
        return `### ${p.name} | *${p.stack}* (${links})\n${bullets}`;
      })
      .join("\n\n");

    const experienceMd = resumeData.experience
      .map((exp) => {
        const bullets = exp.bullets.map((b) => `- ${b}`).join("\n");
        return `### ${exp.role} (${exp.dates})\n*${exp.organization}* — *${exp.location}*\n${bullets}`;
      })
      .join("\n\n");

    const skillsMd = resumeData.skills
      .map((s) => `- **${s.category}:** ${s.items.join(", ")}`)
      .join("\n");

    const md = [
      `# ${resumeData.name}`,
      contactLine,
      "",
      "## Education",
      educationMd,
      "",
      "## Projects",
      projectsMd,
      "",
      "## Experience",
      experienceMd,
      "",
      "## Technical Skills",
      skillsMd,
    ].join("\n");

    const ok = await copyToClipboard(md);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="resume-modal-backdrop modal-backdrop fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-6 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="resume-modal-panel modal-panel relative w-full max-w-[850px] max-h-[92vh] sm:max-h-[90vh] flex flex-col rounded-2xl bg-paper border border-line-strong shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Theme-aware Modal Toolbar */}
        <div className="no-print flex items-center justify-between px-4 sm:px-6 py-3 border-b border-line bg-surface gap-2">
          <span
            id="resume-modal-title"
            className="text-xs sm:text-sm font-medium text-ink"
          >
            Resume
          </span>

          <div className="flex items-center gap-2">
            <a
              href={developerBio.resumePdfUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-ink hover:opacity-90 text-paper text-xs font-medium transition-opacity min-h-[36px]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopyMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-paper hover:bg-surface border border-line-strong text-xs font-medium text-ink transition-colors cursor-pointer min-h-[36px]"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {copied ? "Copied Markdown" : "Copy Markdown"}
              </span>
              <span className="sm:hidden">{copied ? "Copied" : "Copy"}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-paper hover:bg-surface border border-line-strong text-xs font-medium text-ink transition-colors cursor-pointer min-h-[36px]"
            >
              <Printer className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-paper transition-colors cursor-pointer"
              aria-label="Close resume"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Jake's Resume Document Sheet */}
        <article
          data-lenis-prevent
          className="resume-sheet overflow-y-auto overscroll-contain bg-white text-black px-5 py-6 sm:px-11 sm:py-9 space-y-4 text-[12.5px] sm:text-[13px] leading-[1.35]"
        >
          {/* Centered Header */}
          <header className="text-center space-y-1">
            <h2 className="resume-small-caps text-[26px] sm:text-[30px] font-bold tracking-[0.02em] leading-tight text-black">
              {resumeData.name}
            </h2>
            <p className="text-[11.5px] sm:text-[12.5px] text-black flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
              <span>{resumeData.location}</span>
              {resumeData.contacts.map((contact) => {
                const isExternal = contact.href.startsWith("http");
                return (
                  <Fragment key={contact.href}>
                    <span aria-hidden="true">|</span>
                    <a
                      href={contact.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "me noopener noreferrer" : undefined}
                      className="underline decoration-black/80 underline-offset-2 hover:decoration-black text-black"
                    >
                      {contact.label}
                    </a>
                  </Fragment>
                );
              })}
            </p>
          </header>

          {/* Education */}
          <section className="space-y-1.5">
            <h3 className="resume-small-caps text-[15px] sm:text-[16px] font-normal tracking-[0.02em] text-black border-b border-black pb-0.5">
              Education
            </h3>
            <div className="pl-2 sm:pl-3 space-y-2">
              {resumeData.education.map((edu) => (
                <div key={edu.institution} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold text-black">{edu.institution}</span>
                    <span className="text-black">{edu.location}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap italic text-[12px] sm:text-[12.5px]">
                    <span>{edu.degree}</span>
                    <span>{edu.dates}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-2">
            <h3 className="resume-small-caps text-[15px] sm:text-[16px] font-normal tracking-[0.02em] text-black border-b border-black pb-0.5">
              Projects
            </h3>
            <div className="pl-2 sm:pl-3 space-y-2.5">
              {resumeData.projects.map((project) => (
                <div key={project.name} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-x-3 gap-y-0.5 flex-wrap sm:flex-nowrap">
                    <div className="min-w-0">
                      <span className="font-bold text-black">{project.name}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        |
                      </span>
                      <em className="italic text-black">{project.stack}</em>
                    </div>
                    <div className="shrink-0 text-[12px] sm:text-[12.5px] whitespace-nowrap">
                      {project.links.map((link, idx) => (
                        <Fragment key={link.href}>
                          {idx > 0 && (
                            <span className="mx-1.5" aria-hidden="true">
                              |
                            </span>
                          )}
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-black/80 underline-offset-2 hover:decoration-black text-black"
                          >
                            {link.label}
                          </a>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <ul className="list-disc pl-5 space-y-0.5 text-[12px] sm:text-[12.5px] leading-[1.35] text-black marker:text-black">
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-2">
            <h3 className="resume-small-caps text-[15px] sm:text-[16px] font-normal tracking-[0.02em] text-black border-b border-black pb-0.5">
              Experience
            </h3>
            <div className="pl-2 sm:pl-3 space-y-2.5">
              {resumeData.experience.map((exp) => (
                <div key={`${exp.role}-${exp.dates}`} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <span className="font-bold text-black">{exp.role}</span>
                    <span className="text-black">{exp.dates}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 flex-wrap italic text-[12px] sm:text-[12.5px]">
                    <span>{exp.organization}</span>
                    <span>{exp.location}</span>
                  </div>
                  <ul className="list-disc pl-5 pt-0.5 space-y-0.5 text-[12px] sm:text-[12.5px] leading-[1.35] text-black marker:text-black">
                    {exp.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-1.5">
            <h3 className="resume-small-caps text-[15px] sm:text-[16px] font-normal tracking-[0.02em] text-black border-b border-black pb-0.5">
              Technical Skills
            </h3>
            <div className="pl-2 sm:pl-3 space-y-0.5 text-[12px] sm:text-[12.5px] leading-[1.35] text-black">
              {resumeData.skills.map((group) => (
                <p key={group.category}>
                  <strong className="font-bold">{group.category}:</strong>{" "}
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
