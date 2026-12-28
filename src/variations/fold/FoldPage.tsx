import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { plainBio } from "../../data/conceptsData";
import { reflow } from "./reflow";
import { allFolds, countWords, STORY, type Fold, type Part } from "./story";

const EVERYTHING = allFolds();

interface WordsProps {
  text: string;
  id: string;
  before?: string;
  after?: string;
}

/** Splits text into words that can each be moved. Brackets and stops stay attached. */
function Words({ text, id, before = "", after = "" }: WordsProps) {
  const words = text.split(" ");
  return words.map((word, i) => {
    const first = i === 0 && before;
    const last = i === words.length - 1 && after;
    return (
      <Fragment key={i}>
        {i > 0 && " "}
        <span className="w" data-k={`${id}.${i}`}>
          {first && <span className="mark">{before}</span>}
          <span className="t">{word}</span>
          {last && <span className="mark">{after}</span>}
        </span>
      </Fragment>
    );
  });
}

interface PartsProps {
  parts: Part[];
  path: string;
  depth: number;
  open: ReadonlySet<string>;
  toggle: (id: string) => void;
  before?: string;
  after?: string;
}

function Parts({ parts, path, depth, open, toggle, before = "", after = "" }: PartsProps) {
  return parts.map((part, i) => {
    const id = `${path}-${i}`;
    const lead = i === 0 ? before : "";
    const close = i === parts.length - 1 ? after : "";
    let node: ReactNode;
    if (typeof part === "string") node = <Words text={part} id={id} before={lead} after={close} />;
    else if (part.kind === "link") {
      const web = !part.href.startsWith("mailto:");
      node = (
        <a className="link" href={part.href} {...(web && { target: "_blank", rel: "noreferrer" })}>
          <Words text={part.label} id={id} before={lead} after={part.tail + close} />
        </a>
      );
    } else node = <FoldPart fold={part} id={id} depth={depth} open={open} toggle={toggle} close={close} />;
    return (
      <Fragment key={id}>
        {i > 0 && " "}
        {node}
      </Fragment>
    );
  });
}

interface FoldPartProps {
  fold: Fold;
  id: string;
  depth: number;
  open: ReadonlySet<string>;
  toggle: (id: string) => void;
  close: string;
}

function FoldPart({ fold, id, depth, open, toggle, close }: FoldPartProps) {
  const isOpen = open.has(fold.id);
  const tail = fold.tail + close;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    toggle(fold.id);
  };
  return (
    <>
      <span
        className={`fold ${isOpen ? "open" : ""}`}
        data-fold={fold.id}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        onClick={() => toggle(fold.id)}
        onKeyDown={onKeyDown}
      >
        {fold.shot && !isOpen && (
          <>
            <span className="chip" data-k={`${id}.chip`} style={{ backgroundImage: `url(${fold.shot.src})` }} />{" "}
          </>
        )}
        <Words text={fold.label} id={`${id}.label`} after={isOpen ? "" : tail} />
      </span>
      {isOpen && (
        <span className={`body ${depth % 2 ? "" : "slant"}`}>
          {" "}
          {fold.shot && (
            <img className="shot" data-k={`${id}.shot`} src={fold.shot.src} alt={fold.shot.alt} width={1280} height={800} />
          )}
          <Parts
            parts={fold.body}
            path={id}
            depth={depth + 1}
            open={open}
            toggle={toggle}
            before="("
            after={`)${fold.tail === "." ? close : tail}`}
          />
        </span>
      )}
    </>
  );
}

/** Marks label words that end a line, so their underline stops with them. */
function markLineEnds(root: HTMLElement) {
  const words = [...root.querySelectorAll<HTMLElement>(".fold > .w, .link > .w")];
  const tops = words.map((word) => word.offsetTop);
  words.forEach((word, i) => word.classList.toggle("eol", tops[i + 1] !== tops[i]));
}

/** "14 second read" at 230 words a minute, counting up or down to its new value. */
function ReadingTime({ words }: { words: number }) {
  const goal = Math.round((words / 230) * 60);
  const [shown, setShown] = useState(goal);
  useEffect(() => {
    if (shown === goal) return;
    const id = window.setTimeout(() => {
      const gap = goal - shown;
      setShown(shown + Math.sign(gap) * Math.ceil(Math.abs(gap) / 7));
    }, 34);
    return () => window.clearTimeout(id);
  }, [shown, goal]);
  const minutes = Math.floor(shown / 60);
  const seconds = shown % 60;
  return (
    <span className="time">
      {minutes > 0 && `${minutes} min `}
      {seconds} sec read
    </span>
  );
}

export function FoldPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set());
  const words = useMemo(() => countWords(open), [open]);
  const all = open.size === EVERYTHING.length;

  const change = useCallback((next: (current: ReadonlySet<string>) => ReadonlySet<string>) => {
    reflow(rootRef.current!, () => setOpen(next));
  }, []);

  const toggle = useCallback(
    (id: string) => {
      change((current) => {
        const next = new Set(current);
        if (!next.delete(id)) next.add(id);
        return next;
      });
      // Opened low on the screen: bring the label up so there is room to read.
      const label = rootRef.current!.querySelector(`[data-fold="${id}"].open`);
      const top = label?.getBoundingClientRect().top ?? 0;
      if (top > window.innerHeight * 0.4) {
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollBy({ top: top - window.innerHeight * 0.16, behavior: still ? "auto" : "smooth" });
      }
    },
    [change]
  );

  useLayoutEffect(() => markLineEnds(rootRef.current!), [open]);
  useEffect(() => {
    const root = rootRef.current!;
    const observer = new ResizeObserver(() => markLineEnds(root));
    observer.observe(root);
    void document.fonts.ready.then(() => markLineEnds(root));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <main ref={rootRef}>
        <h1>Mahmud Tella, software engineer</h1>
        <div className="story">
          <Parts parts={STORY} path="s" depth={0} open={open} toggle={toggle} />
        </div>
      </main>
      <footer>
        <ReadingTime words={words} />
        <button type="button" onClick={() => change(() => new Set(all ? [] : EVERYTHING))}>
          {all ? "Fold it back up" : "Unfold everything"}
        </button>
        {open.size > 0 && !all && (
          <button type="button" onClick={() => change(() => new Set())}>
            Fold
          </button>
        )}
        <a href={`mailto:${plainBio.email}`}>{plainBio.email}</a>
      </footer>
    </>
  );
}
