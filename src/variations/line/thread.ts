import { el, FIGURES, lineHeight, type Figure, type FigureName } from "./figures";

interface Piece {
  paths: SVGPathElement[];
  figure?: Figure;
  /** Page position of the piece, used to decide when the line gets there. */
  top: number;
  bottom: number;
  length: number;
  drawn: number;
}

const CORNER = 28;

/**
 * Lays one continuous line through every [data-figure] on the page: across each
 * figure, down the side of the page, back across the next. It is drawn as the
 * reader scrolls and never undrawn.
 */
export function startThread(page: HTMLElement, svg: SVGSVGElement) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pieces: Piece[] = [];
  let progress = 0;
  let frameId = 0;
  let last = performance.now();
  const born = last;
  let width = 0;
  let height = 0;
  const pointer = { x: 0, y: 0 };

  function build() {
    // Progress survives a rebuild as "piece number + how far through it".
    let done = 0;
    let rest = progress;
    for (const piece of pieces) {
      const k = Math.min(1, rest / piece.length);
      done += k;
      rest -= piece.length * k;
      if (k < 1) break;
    }

    svg.replaceChildren();
    width = page.clientWidth;
    height = page.offsetHeight;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.style.height = `${height}px`;
    const narrow = width < 720;
    const gutter = narrow ? 11 : 40;
    const stroke = narrow ? 3 : 5;
    const pageTop = page.getBoundingClientRect().top;

    pieces = [];
    let dir: 1 | -1 = 1;
    let from: { x: number; y: number } | null = null;
    for (const box of page.querySelectorAll<HTMLElement>("[data-figure]")) {
      const name = box.dataset.figure as FigureName;
      const rect = box.getBoundingClientRect();
      const top = rect.top - pageTop;
      const y = top + lineHeight(name, width, rect.height);
      const side = dir > 0 ? gutter : width - gutter;

      if (from) {
        const c = CORNER;
        const out = from.x < side ? 1 : -1;
        const path = el(svg, "path", {
          d: `M${from.x} ${from.y}Q${side} ${from.y} ${side} ${from.y + c}V${y - c}Q${side} ${y} ${side - out * c} ${y}`,
          class: "stroke",
          "stroke-width": stroke,
          pathLength: 1,
        });
        pieces.push({ paths: [path], top: from.y, bottom: y, length: Math.max(1, y - from.y), drawn: -1 });
      }

      const g = el(svg, "g", { transform: `translate(0 ${top})` });
      const figure = FIGURES[name]({ g, w: width, h: rect.height, gutter, dir, stroke });
      pieces.push({
        paths: figure.paths,
        figure,
        top,
        bottom: top + rect.height,
        length: width * 1.25,
        drawn: -1,
      });
      from = { x: dir > 0 ? width - gutter - CORNER : gutter + CORNER, y };
      dir = dir > 0 ? -1 : 1;
    }

    progress = 0;
    for (const piece of pieces) {
      const k = Math.max(0, Math.min(1, done));
      progress += piece.length * k;
      done -= k;
    }
  }

  function target() {
    const view = window.innerHeight;
    const y = window.scrollY + view * 0.8 - page.offsetTop;
    if (window.scrollY + view >= document.documentElement.scrollHeight - 4) return Infinity;
    let sum = 0;
    for (const piece of pieces) {
      if (piece.figure) {
        const middle = (piece.top + piece.bottom) / 2;
        if (y < middle && sum > 0) return sum;
        sum += piece.length;
      } else {
        if (y < piece.bottom) return sum + Math.max(0, y - piece.top);
        sum += piece.length;
      }
    }
    return sum;
  }

  function tick(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const total = pieces.reduce((sum, piece) => sum + piece.length, 0);
    const goal = still ? total : Math.min(total, target());
    if (goal > progress) {
      // Fast when far behind, unhurried when keeping pace.
      const step = Math.max(width * 0.85, (goal - progress) * 2.4) * dt;
      progress = still ? total : Math.min(goal, progress + step);
    }

    const viewTop = window.scrollY - page.offsetTop;
    const viewBottom = viewTop + window.innerHeight;
    let before = 0;
    for (const piece of pieces) {
      const drawn = Math.max(0, Math.min(1, (progress - before) / piece.length));
      before += piece.length;
      const changed = drawn !== piece.drawn;
      if (changed) {
        for (const path of piece.paths) {
          path.style.visibility = drawn > 0 ? "visible" : "hidden";
          path.style.strokeDasharray = drawn < 1 ? `${drawn} 2` : "none";
        }
        piece.drawn = drawn;
      }
      const visible = piece.bottom > viewTop - 80 && piece.top < viewBottom + 80;
      if (visible && (changed || !still)) {
        piece.figure?.frame?.({ t: (now - born) / 1000, dt, drawn, still });
      }
    }
    // With motion off nothing changes after the first pass, so check in slowly.
    if (still) return;
    frameId = requestAnimationFrame(tick);
  }

  function redraw() {
    if (page.clientWidth === width && Math.abs(page.offsetHeight - height) < 2) return;
    build();
    if (still) tick(performance.now());
  }

  function hit(clientX: number, clientY: number) {
    const rect = page.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const piece = pieces.find((p) => p.figure && p.drawn >= 1 && y >= p.top && y <= p.bottom);
    return { x, y, piece };
  }

  const onMove = (e: PointerEvent) => {
    const { x, y, piece } = hit(e.clientX, e.clientY);
    if (piece) piece.figure?.move?.(x, y - piece.top, pointer.y - piece.top);
    pointer.x = x;
    pointer.y = y;
  };
  const onTap = (e: PointerEvent) => {
    if ((e.target as Element).closest("a, button")) return;
    const { x, y, piece } = hit(e.clientX, e.clientY);
    pointer.y = y;
    if (piece) piece.figure?.tap?.(x, y - piece.top);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key.length !== 1 || e.key === " " || e.metaKey || e.ctrlKey || e.altKey) return;
    const middle = window.innerHeight / 2 - page.getBoundingClientRect().top;
    const near = pieces.filter((p) => p.figure?.key && Math.abs((p.top + p.bottom) / 2 - middle) < window.innerHeight);
    near.forEach((p) => p.figure?.key?.(e.key.toUpperCase()));
  };

  build();
  const observer = new ResizeObserver(redraw);
  observer.observe(page);
  if (!still) {
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onTap, { passive: true });
    window.addEventListener("keydown", onKey);
  }
  frameId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frameId);
    observer.disconnect();
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onTap);
    window.removeEventListener("keydown", onKey);
    svg.replaceChildren();
  };
}
