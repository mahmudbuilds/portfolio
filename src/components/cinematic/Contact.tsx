import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { copyToClipboard } from "../../utils/clipboard";
import { useLenis } from "../../hooks/useLenis";
import { useLagosTime } from "../../hooks/useLagosTime";
import { EDITORIAL_EASE } from "../../utils/motion";
import { DrawRule, Magnetic, ScrollFillText } from "./Kinetic";

interface ContactProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const lenisRef = useLenis();
  const time = useLagosTime();

  const handleCopy = async () => {
    const ok = await copyToClipboard(plainBio.email);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const scrollToTop = () => {
    const lenis = lenisRef?.current;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="relative px-5 sm:px-8 lg:px-12 pt-24 sm:pt-36 pb-10 sm:pb-14 border-t border-line overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto space-y-14 sm:space-y-20">
        <div className="space-y-8 sm:space-y-12">
          <ScrollFillText
            text="Open to full-time software roles. Let's build something reliable together."
            accents={["full-time", "reliable", "together."]}
            accentStyle="color"
            as="h2"
            className="font-display font-semibold tracking-[-0.04em] leading-[0.95] text-[clamp(2.6rem,7.8vw,7.4rem)] [font-stretch:88%] max-w-[16ch]"
            offset={["start 0.88", "end 0.58"]}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={handleCopy}
                className="group relative inline-flex items-center gap-3 h-14 sm:h-16 px-7 sm:px-9 rounded-full bg-sun text-sun-ink text-base sm:text-lg font-medium overflow-hidden cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                />
                <span className="relative inline-flex items-center gap-3 transition-colors duration-300 group-hover:text-paper">
                  {copied ? (
                    <Check className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span aria-live="polite">
                    {copied ? "Email copied" : plainBio.email}
                  </span>
                </span>
              </button>
            </Magnetic>

            <Magnetic strength={0.2}>
              <button
                type="button"
                onClick={(e) => onOpenResume(e.currentTarget)}
                className="group inline-flex items-center gap-2.5 h-14 sm:h-16 px-7 rounded-full border border-line-strong hover:border-sun text-ink hover:text-sun text-base sm:text-lg font-medium transition-colors duration-300 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>View resume</span>
              </button>
            </Magnetic>
          </motion.div>
        </div>

        <DrawRule />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-sm text-ink-muted">
          <div className="space-y-1">
            <p className="text-ink font-medium">{plainBio.name}</p>
            <p className="font-mono text-xs tnum flex items-center gap-2">
              <span>
                {plainBio.location} · {time ?? "--:--"} WAT
              </span>
              <a
                href="/space"
                aria-label="Space"
                title="Space"
                className="inline-flex items-center justify-center w-5 h-5 text-ink-muted/35 hover:text-ink hover:rotate-90 transition-all duration-500"
              >
                ✦
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center sm:justify-center gap-6 text-ink-secondary">
            <a
              href={plainBio.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-sun transition-colors"
            >
              <span className="roll-link">
                <span>GitHub</span>
                <span aria-hidden="true">GitHub</span>
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={plainBio.twitter}
              target="_blank"
              rel="me noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-sun transition-colors"
            >
              <span className="roll-link">
                <span>X / Twitter</span>
                <span aria-hidden="true">X / Twitter</span>
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={`mailto:${plainBio.email}`}
              className="group inline-flex items-center gap-1 hover:text-sun transition-colors"
            >
              <span className="roll-link">
                <span>Email</span>
                <span aria-hidden="true">Email</span>
              </span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="sm:text-right">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.08em] text-ink-muted hover:text-sun transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <span className="w-8 h-8 rounded-full border border-line-strong group-hover:border-sun flex items-center justify-center transition-colors">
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
