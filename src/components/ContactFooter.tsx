import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Copy, Check, Download, FileText, ArrowUpRight } from "lucide-react";
import { developerBio } from "../data/portfolioData";
import { copyToClipboard } from "../utils/clipboard";
import { EditorialRule } from "./MotionPrimitives";
import { SNAPPY_SPRING } from "../utils/motion";

const currentYear = new Date().getFullYear();

interface ContactFooterProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function ContactFooter({ onOpenResume }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(developerBio.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-paper scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-20 sm:py-28 space-y-14">
        <div className="space-y-8">
          <div className="space-y-4 max-w-[62ch]">
            <h2 className="font-serif text-[clamp(2.35rem,5.8vw,4.35rem)] leading-[1.02] tracking-[-0.03em] font-normal text-ink text-balance">
              Let&apos;s build something{" "}
              <em className="italic text-accent font-normal">reliable</em>.
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              I&apos;m open to full-time full-stack engineering roles on
              product-focused teams. If you&apos;re hiring or want to talk
              through any of the systems above, send a note.
            </p>
          </div>

          {/* Focal Email Address */}
          <div className="space-y-2.5 pt-1">
            <a
              href={`mailto:${developerBio.email}`}
              className="group inline-flex items-baseline gap-3 font-serif text-2xl sm:text-4xl md:text-[2.75rem] leading-tight tracking-[-0.025em] text-ink hover:text-accent transition-colors break-all"
            >
              <span className="border-b border-line-strong group-hover:border-accent transition-colors pb-1">
                {developerBio.email}
              </span>
              <ArrowUpRight
                className="w-6 h-6 sm:w-8 sm:h-8 text-accent shrink-0 transition-transform duration-250 group-hover:translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
            <p className="font-mono text-xs sm:text-[13px] text-ink-muted">
              {developerBio.location} · {developerBio.timezone} ·{" "}
              {developerBio.responsePromise}
            </p>
          </div>

          {/* Closing Action Row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={SNAPPY_SPRING}
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent hover:bg-accent-hover text-accent-ink text-sm font-medium transition-colors cursor-pointer min-h-[46px]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copied email</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy email</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.a
              href={developerBio.resumePdfUrl}
              download
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={SNAPPY_SPRING}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-line-strong hover:border-ink hover:bg-surface text-ink text-sm font-medium transition-colors min-h-[46px]"
            >
              <Download className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              <span>Download PDF resume</span>
            </motion.a>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SNAPPY_SPRING}
              onClick={(e) => onOpenResume(e.currentTarget)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-ink-secondary hover:text-ink hover:bg-surface text-sm font-medium transition-colors cursor-pointer min-h-[46px]"
            >
              <FileText className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
              <span>Preview resume</span>
            </motion.button>
          </div>
        </div>

        <EditorialRule className="bg-line" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-ink-muted">
          <p className="tabular-nums">
            © {currentYear} {developerBio.name} · {developerBio.title}
          </p>

          <div className="flex items-center gap-6">
            <a
              href={developerBio.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="editorial-link gap-1 hover:text-ink transition-colors py-1"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={developerBio.twitter}
              target="_blank"
              rel="me noopener noreferrer"
              className="editorial-link gap-1 hover:text-ink transition-colors py-1"
            >
              <span>X / Twitter</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
