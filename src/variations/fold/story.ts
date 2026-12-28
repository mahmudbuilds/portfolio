import { plainBio } from "../../data/conceptsData";

export interface Fold {
  kind: "fold";
  id: string;
  label: string;
  /** Punctuation that follows the label, or the closing bracket when open. */
  tail: string;
  /** Screenshot shown as a small chip beside the label and full size inside. */
  shot?: { src: string; alt: string };
  body: Part[];
}

export interface Link {
  kind: "link";
  label: string;
  tail: string;
  href: string;
}

export type Part = string | Fold | Link;

const link = (label: string, href: string, tail = ""): Link => ({ kind: "link", label, href, tail });
const fold = (id: string, label: string, tail: string, body: Part[], shot?: Fold["shot"]): Fold => ({
  kind: "fold",
  id,
  label,
  tail,
  body,
  shot,
});

const repo = (name: string) => `${plainBio.github}/${name}`;

/** The whole site: one paragraph, with everything else folded into it. */
export const STORY: Part[] = [
  "I’m Mahmud Tella, a software engineer in",
  fold("place", "Nigeria", ".", [
    "I work remotely with teams anywhere. My clock is on West Africa Time, one hour ahead of UTC, and I usually reply within a day.",
  ]),
  "I",
  fold("start", "started in 2023", "", [
    "because I like turning everyday annoyances into simple, reliable tools. Since then I’ve published 27 public repositories, and I work on",
    fold("both", "both sides of an app", ".", [
      "On screen that means TypeScript, React, Next.js and Tailwind CSS. Behind it, Python, Django REST, PostgreSQL and Convex. Good design feels broken if data gets lost, and a reliable server doesn’t help if the app is confusing.",
    ]),
  ]),
  "and I’ve built",
  fold(
    "rumi",
    "a bill that pays itself",
    ",",
    [
      "It’s called Rumi. Flatmates put their shares of the electricity, data or rent into one pot, and the bill is settled when the pot is full. The hard part was",
      fold("rumi-how", "not trusting a payment too early", ".", [
        "Every payment is checked again with the payment provider, on the server, before a share counts as paid. It adds a brief wait, and nobody can get by with a fake receipt.",
      ]),
      "You can",
      link("open Rumi", "https://rumi-umber.vercel.app"),
      "or",
      link("read its code", repo("rumi"), "."),
    ],
    { src: "/projects/rumi.webp", alt: "Rumi’s home page, with the headline Split Bills & Beyond" }
  ),
  fold(
    "vesper",
    "a workspace you drive from the keyboard",
    ",",
    [
      "It’s called Vesper. Menus and views open with shortcuts, panels move at 60 frames a second, and notes stay in your browser. I gave up",
      fold("vesper-how", "syncing between devices", ".", [
        "Keeping everything on your own machine means no account, no loading screen, and notes that are still there when the Wi-Fi isn’t.",
      ]),
      "You can",
      link("open Vesper", "https://vesper--ai.vercel.app"),
      "or",
      link("read its code", repo("vesper"), "."),
    ],
    { src: "/projects/vesper.webp", alt: "Vesper’s home page, with the headline Keyboard-First Developer Workspace" }
  ),
  fold(
    "resonance",
    "a voice studio that keeps talking",
    ",",
    [
      "It’s called Resonance. It turns text into speech in 9+ languages, and it can clone a voice from a short clip. When the voice service says it’s busy,",
      fold("resonance-how", "a spare key takes over", ".", [
        "The app moves to a healthy key by itself and sends your saved clip again, so a cloned voice keeps working. Credits are counted on the server before each job starts.",
      ]),
      "You can",
      link("open Resonance", "https://tryresonance.vercel.app"),
      "or",
      link("read its code", repo("resonance"), "."),
    ],
    { src: "/projects/resonance.webp", alt: "Resonance’s home page, with the headline Create lifelike voices from text, or clone your own" }
  ),
  fold(
    "inventry",
    "a stockroom that can’t oversell",
    ",",
    [
      "It’s called Inventry. It tracks stock across several warehouses, with separate permissions for admins, managers and staff. If two orders want the last item in the same second,",
      fold("inventry-how", "one of them waits", ".", [
        "PostgreSQL locks that row for the first order and takes the count from 1 to 0. The second order then reads 0 and is told the item is out of stock.",
      ]),
      "You can",
      link("open Inventry", "https://inventry-roan.vercel.app"),
      "or",
      link("read its code", repo("inventry"), "."),
    ],
    { src: "/projects/inventry.webp", alt: "Inventry’s home page, with the headline Never run out of stock. Never oversell." }
  ),
  fold("resumind", "a resume checker that uploads nothing", "", [
    "It’s called ResuMind. It compares a resume with a job post inside your browser and forgets both when you close the tab. Most PDF readers trip on",
    fold("resumind-how", "two-column resumes", ".", [
      "They read straight across the page and mix the two columns together. ResuMind looks at where each piece of text sits, rebuilds the columns, then reads them one at a time.",
    ]),
    "You can",
    link("read its code", repo("ResuMind"), "."),
  ]),
  "and",
  fold("flow", "a queue that saves its own files", ".", [
    "It’s called Flow Batch Automator, a Chrome extension. Give it a list of prompts and one folder, and it saves every full-size image and video there with",
    fold("flow-how", "no Save As pop-ups", ".", [
      "It can only write to the folder you picked, it never overwrites a file, and it remembers the queue if you stop halfway.",
    ]),
    "You can",
    link("read its code", repo("flow-batch-automator"), "."),
  ]),
  "I’m open to full-time roles, so",
  fold("write", "write to me", ".", [
    "The address is",
    link(plainBio.email, `mailto:${plainBio.email}`, "."),
    "There’s also",
    link("my resume", plainBio.resumePdfUrl, ","),
    link("my GitHub", plainBio.github),
    "and",
    link("my X account", plainBio.twitter, "."),
  ]),
];

export function allFolds(parts: Part[] = STORY): string[] {
  return parts.flatMap((part) =>
    typeof part !== "string" && part.kind === "fold" ? [part.id, ...allFolds(part.body)] : []
  );
}

const count = (text: string) => text.split(" ").filter(Boolean).length;

/** Words currently on the page. */
export function countWords(open: ReadonlySet<string>, parts: Part[] = STORY): number {
  return parts.reduce((sum, part) => {
    if (typeof part === "string") return sum + count(part);
    const inside = part.kind === "fold" && open.has(part.id) ? countWords(open, part.body) : 0;
    return sum + count(part.label) + inside;
  }, 0);
}
