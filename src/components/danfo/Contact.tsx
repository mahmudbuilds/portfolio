import { ArrowUp } from "lucide-react";
import { plainBio } from "../../data/conceptsData";
import { useLenis } from "../../hooks/useLenis";
import { useLagosTime } from "../../hooks/useLagosTime";
import { CopyEmail } from "./CopyEmail";

interface ContactProps {
  onOpenResume: (trigger?: HTMLElement | null) => void;
}

const LINKS = [
  { label: "GitHub", href: plainBio.github },
  { label: "X / Twitter", href: plainBio.twitter },
];

const linkClass =
  "inline-flex items-center min-h-11 px-3 sm:px-4 rounded-full font-semibold text-white hover:bg-sun hover:text-sun-ink transition-colors cursor-pointer";

function TailLight({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute bottom-6 sm:bottom-9 ${side === "left" ? "left-3 sm:left-6" : "right-3 sm:right-6"} w-5 sm:w-9 h-24 sm:h-32 rounded-lg overflow-hidden border-[3px] border-sun-ink bg-[#e4311d]`}
    >
      <div className="h-1/3 bg-[#ff9a3d]" />
      <div className="h-1/6 bg-white" />
    </div>
  );
}

/** The page ends at the back of the bus, where danfos carry their slogans. */
export function Contact({ onOpenResume }: ContactProps) {
  const lenisRef = useLenis();
  const time = useLagosTime();

  const scrollToTop = () => {
    const lenis = lenisRef?.current;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0 });
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[linear-gradient(#12143c,#3d3f93_78%)] text-white scroll-mt-16">
      <div data-sky="night" aria-hidden="true" className="absolute inset-0">
        <div className="scene-stars" />
      </div>

      <div className="relative px-3 sm:px-8 pt-16 sm:pt-20">
        <div className="relative z-10 max-w-[980px] mx-auto">
          {/* Roof */}
          <div aria-hidden="true" className="mx-[9%] h-5 rounded-t-xl border-x-8 border-t-8 border-sun-ink" />
          <div className="relative rounded-t-[44px] sm:rounded-t-[80px] rounded-b-2xl bg-sun text-sun-ink border-t-[10px] border-[#ffdc6b]">
            {/* Rear window */}
            <div aria-hidden="true" className="mx-[8%] pt-6 sm:pt-9">
              <div className="relative h-24 sm:h-32 rounded-[22px] sm:rounded-[36px] border-[6px] border-sun-ink bg-[#ffe39a] overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 flex justify-around px-[6%]">
                  {["#6b3f2a", "#55301f", "#8a5234", "#5e3725"].map((skin) => (
                    <div key={skin} className="w-[15%] flex flex-col items-center">
                      <div className="w-1/2 aspect-square rounded-full" style={{ background: skin }} />
                      <div className="w-full h-5 sm:h-9 rounded-t-full bg-[#b3812d]" />
                    </div>
                  ))}
                </div>
                <div className="absolute -inset-y-4 left-[18%] w-[9%] -skew-x-[24deg] bg-white/50" />
              </div>
            </div>

            {/* Tailgate */}
            <div className="livery mt-6 sm:mt-8 px-5 sm:px-12 py-9 sm:py-12 text-center">
              <h2 className="font-display leading-[1.04] text-[clamp(1.85rem,5.4vw,4.4rem)]">
                Let's build something reliable
              </h2>
              <p className="mt-4 text-lg sm:text-xl font-semibold leading-snug">
                {plainBio.availability}. {plainBio.replyTime}.
              </p>
            </div>

            <div className="relative px-10 sm:px-24 py-7 sm:py-10">
              <TailLight side="left" />
              <TailLight side="right" />
              {/* Number plate */}
              <CopyEmail className="block w-full max-w-[560px] mx-auto rounded-xl border-4 border-sun-ink bg-white hover:bg-[#fff3cc] px-3 py-3 sm:py-4 cursor-pointer transition-colors">
                {(copied) => (
                  <>
                    <span className="block text-sm sm:text-base font-semibold">{copied ? "Copied to clipboard" : "Tap to copy"}</span>
                    <span className="block text-[clamp(1.05rem,3.4vw,2.1rem)] font-extrabold tracking-[-0.02em] leading-tight">
                      {plainBio.email}
                    </span>
                  </>
                )}
              </CopyEmail>
            </div>
          </div>

          {/* Bumper */}
          <div className="relative z-10 -mx-1 sm:-mx-5 rounded-2xl bg-sun-ink px-2 sm:px-6 py-2 flex flex-wrap items-center justify-center sm:justify-between gap-x-2">
            <a href={`mailto:${plainBio.email}`} className={linkClass}>
              Send an email
            </a>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="me noopener noreferrer" className={linkClass}>
                {link.label}
              </a>
            ))}
            <button type="button" onClick={(e) => onOpenResume(e.currentTarget)} className={linkClass}>
              View resume
            </button>
          </div>
          <div aria-hidden="true" className="flex justify-between px-[9%] -mt-2">
            <div className="w-[13%] h-14 sm:h-20 rounded-b-xl bg-[#0b0906]" />
            <div className="w-[13%] h-14 sm:h-20 rounded-b-xl bg-[#0b0906]" />
          </div>
        </div>
      </div>

      <div className="relative -mt-9 sm:-mt-12 bg-[#2a2a31] border-t-[10px] border-[#d9d6cc]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-6 flex flex-wrap items-center justify-between gap-x-4 text-white/85">
          <p className="tnum">
            {plainBio.name}, Lagos {time ?? "--:--"}{" "}
            <a href="/space" aria-label="Space version of this portfolio" className="inline-grid place-items-center w-11 h-11 hover:text-sun transition-colors">
              ✦
            </a>
          </p>
          <button type="button" onClick={scrollToTop} className={`${linkClass} -mx-3 sm:-mx-4`}>
            Back to top
            <ArrowUp className="w-4 h-4 ml-2" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
