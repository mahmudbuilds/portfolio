/** Limits of Archivo's width axis, in percent. */
const NARROW = 62;
/** The axis runs straight between these three points and bends at this one. */
const NORMAL = 100;
const WIDE = 125;
/** How far the letter under the pointer can grow past its resting width. */
const PULL = 62;

interface Letter {
  node: HTMLElement;
  /** Advance at each point of the axis, for a font size of 1px. */
  narrow: number;
  normal: number;
  wide: number;
  /** Middle of the letter at rest, 0 to 1 along the line. */
  middle: number;
}

/** Blank space built into each side of a capital, in em. It shows at this size. */
const bearing = (letter: string, straight: string, round: string) =>
  straight.includes(letter) ? 0.062 : round.includes(letter) ? 0.034 : 0.008;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function measure(node: HTMLElement, width: number) {
  node.style.fontStretch = `${width}%`;
  return node.getBoundingClientRect().width / 100;
}

/**
 * Keeps a word exactly as wide as its box. Letters near the pointer widen and
 * the rest give up the space, so the line never gets longer or shorter.
 */
export function startStretch(line: HTMLElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const word = line.firstElementChild as HTMLElement;
  const letters: Letter[] = [];
  // A short word starts wide and a long one starts narrow, which evens out their heights.
  const rest = clamp(128 - word.children.length * 6, 74, 102);
  let room = 0;
  let boxWidth = 0;
  let frameId = 0;
  let last = 0;
  let pointer: number | null = null;
  let at = 0.5;
  let pull = 0;

  const advance = (l: Letter, width: number) =>
    width < NORMAL
      ? l.narrow + ((l.normal - l.narrow) * (width - NARROW)) / (NORMAL - NARROW)
      : l.normal + ((l.wide - l.normal) * (width - NORMAL)) / (WIDE - NORMAL);

  function setup() {
    word.style.transform = "none";
    line.style.fontSize = "100px";
    letters.length = 0;
    for (const node of word.children as HTMLCollectionOf<HTMLElement>) {
      letters.push({
        node,
        narrow: measure(node, NARROW),
        normal: measure(node, NORMAL),
        wide: measure(node, WIDE),
        middle: 0,
      });
    }
    fit();
  }

  function fit() {
    boxWidth = line.clientWidth;
    const natural = letters.reduce((sum, l) => sum + advance(l, rest), 0);
    const text = word.textContent!.toUpperCase();
    const before = bearing(text[0], "BDEFHIKLMNPRU", "CGOQS");
    const after = bearing(text[text.length - 1], "HIMNU", "BDEGLOQS");
    const inked = natural - before - after;
    const size = Math.min(boxWidth / inked, window.innerHeight * 0.6);
    room = natural;
    let x = 0;
    for (const l of letters) {
      const w = advance(l, rest);
      l.middle = (x + w / 2) / natural;
      x += w;
    }
    line.style.fontSize = `${size}px`;
    word.style.transform = `scaleX(${boxWidth / (inked * size)}) translateX(${-before}em)`;
    draw();
  }

  function draw() {
    const wish = letters.map((l) => rest + PULL * pull * Math.exp(-(((l.middle - at) / 0.17) ** 2)));
    // Find how much every letter has to give back for the line to fit.
    let low = -WIDE;
    let high = WIDE;
    for (let i = 0; i < 14; i++) {
      const give = (low + high) / 2;
      const total = letters.reduce((sum, l, k) => sum + advance(l, clamp(wish[k] - give, NARROW, WIDE)), 0);
      if (total > room) low = give;
      else high = give;
    }
    letters.forEach((l, k) => {
      l.node.style.fontStretch = `${clamp(wish[k] - high, NARROW, WIDE).toFixed(2)}%`;
    });
  }

  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    // With no pointer on it, a slow wave runs along the word.
    const goal = pointer ?? 0.5 + Math.sin(now / 1500) * 0.5;
    at += (goal - at) * Math.min(1, dt * (pointer === null ? 3 : 11));
    pull += ((pointer === null ? 0.55 : 1) - pull) * Math.min(1, dt * 5);
    draw();
    frameId = requestAnimationFrame(tick);
  }

  const onMove = (e: PointerEvent) => {
    const box = line.getBoundingClientRect();
    pointer = (e.clientX - box.left) / box.width;
  };
  const onLeave = () => {
    pointer = null;
  };

  setup();
  const resize = new ResizeObserver(() => {
    if (line.clientWidth !== boxWidth) fit();
  });
  resize.observe(line);
  const watch = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frameId);
    if (!entry.isIntersecting || still) return;
    last = performance.now();
    frameId = requestAnimationFrame(tick);
  });
  watch.observe(line);
  if (!still) {
    line.addEventListener("pointermove", onMove, { passive: true });
    line.addEventListener("pointerleave", onLeave);
    line.addEventListener("pointercancel", onLeave);
  }

  return () => {
    cancelAnimationFrame(frameId);
    resize.disconnect();
    watch.disconnect();
    line.removeEventListener("pointermove", onMove);
    line.removeEventListener("pointerleave", onLeave);
    line.removeEventListener("pointercancel", onLeave);
  };
}
