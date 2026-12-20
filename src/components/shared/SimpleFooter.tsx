import { useState } from "react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { copyToClipboard } from "../../utils/clipboard";
import { LiquidMetalButton } from "./LiquidMetalButton";

interface SimpleFooterProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
  onOpenConcepts?: () => void;
  compact?: boolean;
}

export function SimpleFooter({
  onOpenResume,
  onOpenConcepts,
  compact = false,
}: SimpleFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer className={`border-t border-line ${compact ? "pt-10 pb-24" : "pt-16 pb-20"}`}>
      <div className="space-y-8">
        <div className="space-y-3 max-w-xl">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-ink">
            Say hello
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            I am open to full-time software roles. Send an email anytime if you
            are hiring or want to talk about any of these projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <LiquidMetalButton onClick={handleCopy}>
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>Email copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 opacity-80" aria-hidden="true" />
                <span>Copy {plainBio.email}</span>
              </>
            )}
          </LiquidMetalButton>

          <button
            type="button"
            onClick={(e) => onOpenResume(e.currentTarget)}
            className="inline-flex items-center gap-2 px-4 h-[48px] rounded-full border border-line-strong hover:border-ink text-ink text-sm font-medium transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-ink-muted" aria-hidden="true" />
            <span>View resume</span>
          </button>
        </div>

        <div className="pt-6 border-t border-line/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <span>
            {plainBio.name} · {plainBio.location} · {plainBio.replyTime}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            {onOpenConcepts && (
              <a
                href="/concepts"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenConcepts();
                }}
                className="clean-link hover:text-ink transition-colors"
              >
                Other layouts
              </a>
            )}
            <a
              href={plainBio.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="clean-link gap-1 hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
            <a
              href={plainBio.twitter}
              target="_blank"
              rel="me noopener noreferrer"
              className="clean-link gap-1 hover:text-ink transition-colors"
            >
              <span>X / Twitter</span>
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
