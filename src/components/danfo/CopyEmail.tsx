import { useState, type ReactNode } from "react";
import { plainBio } from "../../data/conceptsData";
import { copyToClipboard } from "../../utils/clipboard";

interface CopyEmailProps {
  className?: string;
  children: (copied: boolean) => ReactNode;
}

/** Button that copies the email address and reports back for two seconds. */
export function CopyEmail({ className, children }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (await copyToClipboard(plainBio.email)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <button type="button" onClick={handleCopy} className={className}>
      <span aria-live="polite">{children(copied)}</span>
    </button>
  );
}
