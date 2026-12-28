import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { CopyEmail } from "../../components/danfo/CopyEmail";
import { plainBio, plainSkills, plainStory, type PlainProject } from "../../data/conceptsData";
import { playClick } from "./click";
import { KEYS, type KeyId } from "./keys";
import type { PadScene } from "./scene";

const panel: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.055 } },
  gone: { opacity: 0, y: -10, transition: { duration: 0.14 } },
};

const row: Variants = {
  hidden: { opacity: 0, y: 26 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
};

const Row = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div variants={row} className={className}>
    {children}
  </motion.div>
);

function Home() {
  return (
    <>
      <Row>
        <h1>{plainBio.headline}</h1>
      </Row>
      <Row>
        <p className="lead">
          I’m Mahmud Tella, a software engineer in Nigeria. Each of the first six keys opens something I built.
        </p>
      </Row>
      <Row>
        <p className="hint for-keys">Click a key, or press 1 to 8 on your own keyboard.</p>
        <p className="hint for-touch">Tap a key.</p>
      </Row>
    </>
  );
}

function Project({ project }: { project: PlainProject }) {
  return (
    <>
      <Row>
        <h2 className={project.title.length > 12 ? "long" : undefined}>{project.title}</h2>
      </Row>
      <Row>
        <p className="lead">{project.summary}</p>
      </Row>
      <Row className="links">
        {project.liveUrl && (
          <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">
            Open {project.title}
          </a>
        )}
        <a className={project.liveUrl ? "" : "button"} href={project.githubUrl} target="_blank" rel="noreferrer">
          Read the code
        </a>
      </Row>
      {project.screenshot && (
        <Row>
          <img
            className="shot"
            src={`/projects/${project.id}.webp`}
            alt={project.screenshotAlt ?? ""}
            width={1280}
            height={800}
          />
        </Row>
      )}
      <Row>
        <dl className="spec">
          <div>
            <dt>The problem</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>The build</dt>
            <dd>{project.whatIBuilt}</dd>
          </div>
          <div>
            <dt>The trade-off</dt>
            <dd>{project.tradeoff}</dd>
          </div>
          <div>
            <dt>Made with</dt>
            <dd>{project.tools.join(", ")}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.dateLabel}</dd>
          </div>
        </dl>
      </Row>
    </>
  );
}

function About() {
  return (
    <>
      <Row>
        <h2>{plainStory.heading}</h2>
      </Row>
      <Row>
        <p className="lead">{plainStory.lead}</p>
      </Row>
      {plainStory.paragraphs.map((text) => (
        <Row key={text}>
          <p>{text}</p>
        </Row>
      ))}
      <Row>
        <dl className="spec">
          {plainSkills.map((skill) => (
            <div key={skill.group}>
              <dt>{skill.group}</dt>
              <dd>{skill.items.join(", ")}</dd>
            </div>
          ))}
          {plainStory.chapters.map((chapter) => (
            <div key={chapter.period}>
              <dt>{chapter.period}</dt>
              <dd>{chapter.detail}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </>
  );
}

function Contact() {
  return (
    <>
      <Row>
        <h2>Write to me</h2>
      </Row>
      <Row>
        <p className="lead">
          {plainBio.availability}. {plainBio.replyTime}.
        </p>
      </Row>
      <Row>
        <a className="email" href={`mailto:${plainBio.email}`}>
          {plainBio.email}
        </a>
      </Row>
      <Row className="links">
        <CopyEmail className="button">{(copied) => (copied ? "Copied" : "Copy the address")}</CopyEmail>
        <a href={plainBio.resumePdfUrl} target="_blank" rel="noreferrer">
          Resume (PDF)
        </a>
        <a href={plainBio.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={plainBio.twitter} target="_blank" rel="noreferrer">
          X
        </a>
      </Row>
    </>
  );
}

const fromHash = (): KeyId | null => KEYS.find((key) => `#${key.id}` === window.location.hash)?.id ?? null;

export function PadPage() {
  const hostRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<PadScene | null>(null);
  const [selected, setSelected] = useState<KeyId | null>(fromHash);
  const [sound, setSound] = useState(true);
  const [scene, setScene] = useState<"loading" | "ready" | "failed">("loading");
  const latest = useRef({ selected, sound });

  useEffect(() => {
    latest.current = { selected, sound };
    sceneRef.current?.select(selected);
  }, [selected, sound, scene]);

  const press = useCallback((id: KeyId | null) => {
    const next = id === latest.current.selected ? null : id;
    const index = KEYS.findIndex((key) => key.id === id);
    if (latest.current.sound) playClick(0.92 + index * 0.025);
    setSelected(next);
    window.history.replaceState(null, "", next ? `#${next}` : window.location.pathname);
    textRef.current?.scrollTo({ top: 0 });
  }, []);

  const turn = useCallback(
    (step: 1 | -1) => {
      const index = KEYS.findIndex((key) => key.id === latest.current.selected);
      const from = index < 0 && step < 0 ? 0 : index;
      press(KEYS[(from + step + KEYS.length) % KEYS.length].id);
    },
    [press]
  );

  useEffect(() => {
    let cancelled = false;
    const typeface = Promise.race([
      document.fonts.load('600 20px "Barlow"'),
      new Promise((resolve) => window.setTimeout(resolve, 1500)),
    ]);
    Promise.all([import("./scene"), typeface])
      .then(([{ createPad }]) => {
        if (cancelled) return;
        sceneRef.current = createPad(hostRef.current!, { onPress: press, onTurn: turn });
        setScene("ready");
      })
      .catch(() => !cancelled && setScene("failed"));
    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [press, turn]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const number = Number(e.key);
      if (number >= 1 && number <= KEYS.length) press(KEYS[number - 1].id);
      else if (e.key === "ArrowRight") turn(1);
      else if (e.key === "ArrowLeft") turn(-1);
      else if (e.key === "Escape" && latest.current.selected) press(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press, turn]);

  const current = KEYS.find((key) => key.id === selected);

  return (
    <MotionConfig reducedMotion="user">
      <div className="desk">
        <header>
          <button type="button" className="name" onClick={() => selected && press(null)}>
            Mahmud Tella
          </button>
          <button type="button" aria-pressed={sound} onClick={() => setSound((on) => !on)}>
            Sound {sound ? "on" : "off"}
          </button>
        </header>

        <div ref={hostRef} className={`pad ${scene}`} aria-hidden="true" />

        <main ref={textRef} className="text" tabIndex={-1} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div key={selected ?? "home"} variants={panel} initial="hidden" animate="shown" exit="gone" className="panel">
              {!current && <Home />}
              {current?.project && <Project project={current.project} />}
              {selected === "me" && <About />}
              {selected === "mail" && <Contact />}
            </motion.div>
          </AnimatePresence>
        </main>

        <nav aria-label="Keys">
          {KEYS.map((key, i) => (
            <button key={key.id} type="button" aria-pressed={key.id === selected} onClick={() => press(key.id)}>
              <span>{i + 1}</span> {key.name}
            </button>
          ))}
        </nav>
      </div>
    </MotionConfig>
  );
}
