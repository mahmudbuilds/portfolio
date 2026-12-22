import { useState } from "react";
import { ArrowLeft, ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { useLenis } from "../../hooks/useLenis";
import { copyToClipboard } from "../../utils/clipboard";

export function SpaceContact() {
  const [copied, setCopied] = useState(false);
  const time = useLagosTime();
  const lenisRef = useLenis();

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="relative px-5 sm:px-8 lg:px-12 pt-24 pb-12 scroll-mt-20 border-t border-white/15 bg-black/75 backdrop-blur-md"
    >
      <div className="max-w-[1440px] mx-auto space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/55">
              SECTOR 06 / OPEN A CHANNEL
            </p>
            <h2 className="font-display font-semibold text-white tracking-[-0.04em] leading-[0.94] text-[clamp(2.6rem,7vw,6rem)]">
              Let&apos;s build something dependable.
            </h2>
            <p className="text-base text-white/70 max-w-[44ch] leading-relaxed">
              {plainBio.availability}. {plainBio.replyTime}.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
            <a
              href={`mailto:${plainBio.email}`}
              className="group inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-white text-black text-sm sm:text-base font-medium hover:bg-white/90 transition-colors"
            >
              <span>{plainBio.email}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-white/20 text-xs font-mono uppercase tracking-[0.1em] text-white/80 hover:text-white hover:border-white/50 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={plainBio.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg border border-white/20 text-xs font-mono uppercase tracking-[0.1em] text-white/80 hover:text-white hover:border-white/50 transition-colors"
              >
                <span>Resume PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom rail */}
        <div className="pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-sm">
          <div className="space-y-1">
            <p className="text-white font-medium">{plainBio.name}</p>
            <p className="font-mono text-xs text-white/55 tnum">
              {plainBio.location} · {time ?? "--:--"} WAT
            </p>
          </div>

          <div className="flex flex-wrap items-center sm:justify-center gap-6 text-white/75 font-mono text-xs uppercase tracking-[0.1em]">
            <a
              href={plainBio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={plainBio.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <span>X / Twitter</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/"
              className="inline-flex items-center gap-1 text-white/90 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Earth</span>
            </a>
          </div>

          <div className="sm:text-right">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.1em] text-white/65 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <span className="w-8 h-8 rounded-full border border-white/25 group-hover:border-white flex items-center justify-center transition-colors">
                <ArrowUp
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
