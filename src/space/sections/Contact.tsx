import { useState } from "react";
import { plainBio } from "../../data/conceptsData";
import { useLagosTime } from "../../hooks/useLagosTime";
import { copyToClipboard } from "../../utils/clipboard";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const time = useLagosTime();

  const copyEmail = async () => {
    if (!(await copyToClipboard(plainBio.email))) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      data-stop="contact"
      aria-labelledby="contact-title"
      className="relative flex min-h-[115svh] items-end px-5 pb-24 sm:px-10 sm:pb-28"
      style={{ "--accent": "#ffc48a" } as React.CSSProperties}
    >
      <div className="stop-content mx-auto w-full max-w-[1500px]">
        <h2 id="contact-title" className="display text-shade max-w-[9ch] text-[clamp(2.3rem,5.4vw,6rem)]">
          Close enough to say hello
        </h2>
        <p className="text-shade mt-6 max-w-[44ch] text-lg leading-relaxed sm:text-xl">
          I am open to full-time roles. Send me an email and I will usually reply within a day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${plainBio.email}`} className="button button-solid">
            {plainBio.email}
          </a>
          <button type="button" onClick={copyEmail} className="button button-line">
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>
        <div className="text-shade mt-12 flex flex-col gap-4 border-t border-line pt-6 text-[15px] text-dust sm:flex-row sm:justify-between">
          <p>
            {plainBio.location}
            {time && `. It is ${time} here.`}
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={plainBio.github} target="_blank" rel="me noopener noreferrer" className="text-link">
              GitHub
            </a>
            <a href={plainBio.twitter} target="_blank" rel="me noopener noreferrer" className="text-link">
              X / Twitter
            </a>
            <a href="#top" className="text-link">
              Fly home
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
