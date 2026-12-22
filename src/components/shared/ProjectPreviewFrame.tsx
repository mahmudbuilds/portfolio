import type { PlainProject } from "../../data/conceptsData";
import { Check, Lock, FileText, FolderCheck, ShieldCheck } from "lucide-react";

interface ProjectPreviewFrameProps {
  project: PlainProject;
  compact?: boolean;
  frameless?: boolean;
  eager?: boolean;
  className?: string;
}

export function ProjectPreviewFrame({
  project,
  compact = false,
  frameless = false,
  eager = false,
  className = "",
}: ProjectPreviewFrameProps) {
  const frameClass = frameless ? "" : "rounded-xl border border-line";

  if (project.screenshot) {
    const webpScreenshot = project.screenshot.replace(/\.png(\?.*)?$/i, ".webp$1");
    return (
      <div
        className={`relative overflow-hidden ${frameClass} bg-surface ${className}`}
      >
        <picture>
          {webpScreenshot !== project.screenshot && (
            <source srcSet={webpScreenshot} type="image/webp" />
          )}
          <img
            src={project.screenshot}
            alt={project.screenshotAlt ?? `${project.title} preview`}
            width={1280}
            height={800}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : undefined}
            decoding="async"
            className="w-full h-full object-cover object-top block transition-transform duration-500 ease-out"
          />
        </picture>
      </div>
    );
  }

  if (project.id === "inventry") {
    return (
      <div
        className={`relative overflow-hidden ${frameClass} bg-surface-elevated flex flex-col ${
          compact ? "p-3.5 gap-2.5" : "p-5 sm:p-6 gap-4"
        } ${className}`}
        aria-label="Inventry warehouse stock preview"
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-line">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-2 h-2 rounded-full bg-ink/80 shrink-0" />
            <span className="text-xs font-medium text-ink truncate">
              Lagos Main Warehouse
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono signal-green-bg px-2 py-0.5 rounded-full shrink-0">
            <Lock className="w-3 h-3" aria-hidden="true" />
            Protected
          </span>
        </div>

        <div className="space-y-2 flex-1 flex flex-col justify-center">
          {[
            { name: "Wireless Headset", loc: "Aisle B2", qty: 14, state: "In stock" },
            { name: "USB-C Multi Dock", loc: "Aisle A4", qty: 2, state: "Low stock" },
            { name: "Monitor Desk Stand", loc: "Aisle C1", qty: 0, state: "Sold out" },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-surface border border-line/70"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink truncate">{row.name}</p>
                {!compact && (
                  <p className="text-[11px] text-ink-muted">{row.loc}</p>
                )}
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="font-mono text-xs tabular-nums text-ink font-medium">
                  {row.qty} left
                </span>
                {!compact && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      row.qty === 0
                        ? "bg-accent-soft text-ink-muted"
                        : row.qty <= 2
                          ? "signal-amber-bg"
                          : "signal-green-bg"
                    }`}
                  >
                    {row.state}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {!compact && (
          <div className="pt-2.5 border-t border-line flex items-center justify-between text-[11px] font-mono text-ink-muted">
            <span>2 orders arrived together</span>
            <span className="text-ink">1 approved · 1 stopped</span>
          </div>
        )}
      </div>
    );
  }

  if (project.id === "resumind") {
    return (
      <div
        className={`relative overflow-hidden ${frameClass} bg-surface-elevated flex flex-col ${
          compact ? "p-3.5 gap-2.5" : "p-5 sm:p-6 gap-4"
        } ${className}`}
        aria-label="ResuMind private resume check preview"
      >
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-line">
          <div className="flex items-center gap-1.5 min-w-0">
            <FileText className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium text-ink truncate">
              two_column_resume.pdf
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-mono signal-blue-bg px-2 py-0.5 rounded-full shrink-0">
            <ShieldCheck className="w-3 h-3" aria-hidden="true" />
            On your device
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 flex-1 items-stretch">
          <div className="rounded-lg bg-surface border border-line/70 p-3 flex flex-col gap-2">
            <span className="text-[10px] font-mono text-ink-muted">Left column</span>
            <div className="h-2 w-3/4 rounded-full bg-ink/20" />
            <div className="h-1.5 w-full rounded-full bg-ink/10" />
            <div className="h-1.5 w-5/6 rounded-full bg-ink/10" />
            {!compact && (
              <>
                <div className="h-1.5 w-4/5 rounded-full bg-ink/10 mt-1" />
                <div className="h-1.5 w-2/3 rounded-full bg-ink/10" />
              </>
            )}
          </div>
          <div className="rounded-lg bg-surface border border-line/70 p-3 flex flex-col gap-2">
            <span className="text-[10px] font-mono text-ink-muted">Right column</span>
            <div className="h-2 w-2/3 rounded-full bg-ink/20" />
            <div className="h-1.5 w-full rounded-full bg-ink/10" />
            <div className="h-1.5 w-4/6 rounded-full bg-ink/10" />
            {!compact && (
              <>
                <div className="h-1.5 w-5/6 rounded-full bg-ink/10 mt-1" />
                <div className="h-1.5 w-1/2 rounded-full bg-ink/10" />
              </>
            )}
          </div>
        </div>

        <div className="pt-2.5 border-t border-line flex items-center justify-between text-[11px]">
          <span className="text-ink-muted">Reading order kept clean</span>
          <span className="font-mono font-medium text-ink tabular-nums">88% match</span>
        </div>
      </div>
    );
  }

  // Flow Batch Automator
  return (
    <div
      className={`relative overflow-hidden ${frameClass} bg-surface-elevated flex flex-col ${
        compact ? "p-3.5 gap-2.5" : "p-5 sm:p-6 gap-4"
      } ${className}`}
      aria-label="Flow Batch Automator queue preview"
    >
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-line">
        <div className="flex items-center gap-1.5 min-w-0">
          <FolderCheck className="w-3.5 h-3.5 text-ink-muted shrink-0" aria-hidden="true" />
          <span className="text-xs font-medium text-ink truncate">
            ~/Pictures/Campaign
          </span>
        </div>
        <span className="text-[11px] font-mono text-ink-muted shrink-0">
          No pop-ups
        </span>
      </div>

      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {[
          { file: "01_morning_light.png", size: "2K · Saved", done: true },
          { file: "02_ceramic_table.png", size: "4K · Saved", done: true },
          { file: "03_studio_portrait.png", size: "Queued", done: false },
        ].map((item) => (
          <div
            key={item.file}
            className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-surface border border-line/70"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                  item.done
                    ? "bg-ink text-paper"
                    : "border border-line-strong text-transparent"
                }`}
              >
                <Check className="w-2.5 h-2.5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] text-ink truncate">
                {item.file}
              </span>
            </div>
            <span className="font-mono text-[10px] text-ink-muted shrink-0">
              {item.size}
            </span>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="pt-2.5 border-t border-line flex items-center justify-between text-[11px] text-ink-muted">
          <span>Saves straight to your chosen folder</span>
          <span className="font-mono text-ink">2 / 3 done</span>
        </div>
      )}
    </div>
  );
}
