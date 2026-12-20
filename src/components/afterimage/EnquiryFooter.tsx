import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { afterimageBio } from "../../data/afterimageData";
import { copyToClipboard } from "../../utils/clipboard";

interface EnquirySectionProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

/**
 * Piece 9 (Enquiry): rendered inside `.ts-flow`.
 */
export function EnquirySection({ onOpenResume }: EnquirySectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(afterimageBio.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className="piece-9 scroll-mt-10 pb-14 sm:pb-24"
      aria-labelledby="contact-heading"
    >
      <h2 id="contact-heading" className="heading">
        Open to full-time software roles.
      </h2>

      <p className="context text-base sm:text-lg text-ink-secondary leading-relaxed">
        Based in {afterimageBio.location} ({afterimageBio.timezone}).{" "}
        {afterimageBio.replyTime}. Reach me at{" "}
        <span className="text-ink font-medium break-all">
          {afterimageBio.email}
        </span>{" "}
        if you are hiring or want to walk through any project here.
      </p>

      <div className="action flex flex-wrap items-center gap-4 pt-2">
        <button type="button" onClick={handleCopy} className="ts-button">
          {copied ? (
            <>
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Email copied</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </button>

        <a
          href={`mailto:${afterimageBio.email}`}
          className="ts-button-quiet"
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Open mail app</span>
        </a>

        <button
          type="button"
          onClick={(e) => onOpenResume(e.currentTarget)}
          className="ts-button-quiet"
        >
          <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>View resume</span>
        </button>
      </div>
    </section>
  );
}

/**
 * Full-width site footer rendered OUTSIDE `.ts-flow` so it keeps a clean single row.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-line px-[clamp(min(1.25rem,6vw),3.6vw,5rem)] py-8 text-sm text-ink-muted">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span>
          {afterimageBio.name} ({afterimageBio.handle}) · {afterimageBio.location}
        </span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={afterimageBio.github}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink underline underline-offset-4"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={afterimageBio.twitter}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-ink underline underline-offset-4"
          >
            <span>X / Twitter</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a href="/OFL.txt" className="hover:text-ink underline underline-offset-4">
            Public Sans (OFL 1.1)
          </a>
        </div>
      </div>
    </footer>
  );
}
