import { ASTRONAUT } from "./astronaut";
import { PluckedString } from "./string";

const NS = "http://www.w3.org/2000/svg";

export function el<K extends keyof SVGElementTagNameMap>(
  parent: Element,
  tag: K,
  attrs: Record<string, string | number> = {}
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

export interface Stage {
  g: SVGGElement;
  w: number;
  h: number;
  /** Distance from the page edge to the line where it runs down the side. */
  gutter: number;
  /** 1 when the line travels left to right, -1 when it travels back. */
  dir: 1 | -1;
  stroke: number;
}

export interface Frame {
  t: number;
  dt: number;
  /** How much of the line has been drawn through this figure, 0 to 1. */
  drawn: number;
  still: boolean;
}

export interface Figure {
  /** The travelling line, then any branches drawn beside it. */
  paths: SVGPathElement[];
  frame?: (f: Frame) => void;
  /** Pointer moved to x, y inside the figure. */
  move?: (x: number, y: number, fromY: number) => void;
  tap?: (x: number, y: number) => void;
  key?: (name: string) => void;
}

const smooth = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const astronautHeight = (w: number, h: number) => clamp(Math.min(h * 0.86, w * 0.62), 190, 440);
const r1 = (n: number) => Math.round(n * 10) / 10;

function plot(fn: (u: number) => [number, number], from: number, to: number, steps: number) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const [x, y] = fn(from + ((to - from) * i) / steps);
    d += `${i ? "L" : "M"}${r1(x)} ${r1(y)}`;
  }
  return d;
}

function line(s: Stage, d = "") {
  return el(s.g, "path", { d, class: "stroke", "stroke-width": s.stroke, pathLength: 1 });
}

function words(s: Stage, content: string, anchor = "middle", cls = "label") {
  const node = el(s.g, "text", { class: cls, "text-anchor": anchor });
  node.textContent = content;
  return node;
}

function put(node: Element, x: number, y: number, extra = "") {
  node.setAttribute("transform", `translate(${r1(x)} ${r1(y)})${extra}`);
}

const show = (node: SVGElement, amount: number) => {
  node.style.opacity = String(clamp(amount, 0, 1));
};

/** The opening line. The astronaut sits on it and rides whatever happens to it. */
function hero(s: Stage): Figure {
  const { w, h } = s;
  const tall = astronautHeight(w, h);
  const scale = tall / ASTRONAUT.height;
  const ground = h - (ASTRONAUT.height - ASTRONAUT.seat) * scale - 12;
  const seat = w < 720 ? 0.62 : 0.76;
  const string = new PluckedString(110);
  const x0 = -10;
  const x1 = w - s.gutter - 28;
  const span = x1 - x0;
  const path = line(s);
  const rider = el(s.g, "g");
  const figure = el(rider, "g", {
    transform: `scale(${scale}) translate(${-ASTRONAUT.width * 0.5} ${-ASTRONAUT.seat})`,
  });
  el(figure, "path", { d: ASTRONAUT.body, class: "paper" });
  el(figure, "path", { d: ASTRONAUT.ink, class: "solid" });

  let landed = -1;
  return {
    paths: [path],
    frame: ({ t, dt, drawn, still }) => {
      const reached = drawn > seat || still;
      if (reached && landed < 0) landed = t;
      const fall = still ? 1 : landed < 0 ? 0 : clamp((t - landed) / 0.42, 0, 1);
      if (fall === 1 && landed >= 0 && landed !== Infinity) {
        if (!still) string.pluck(seat, 46, 0.09);
        landed = Infinity;
      }
      if (landed === Infinity || fall === 1) string.step(still ? 0 : dt);
      path.setAttribute("d", plot((u) => [x0 + u * span, ground + string.at(u)], 0, 1, 160));
      const drop = landed === Infinity ? 0 : (1 - fall * fall) * -(tall * 1.1);
      put(
        rider,
        x0 + seat * span,
        ground + string.at(seat) + drop,
        ` rotate(${r1(string.tilt(seat, span) * 0.8)})`
      );
      show(rider, landed === Infinity ? 1 : fall * 4);
    },
    move: (x, y, fromY) => {
      const u = (x - x0) / span;
      const top = ground + string.at(u);
      if ((fromY - top) * (y - top) < 0) string.pluck(u, clamp((y - fromY) * 1.6, -44, 44));
    },
    tap: (x, y) => {
      if (Math.abs(y - ground) < tall) string.pluck((x - x0) / span, 40);
    },
  };
}

/** Rumi: one bill splits three ways and comes back together as a paid pot. */
function rumi(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const fx = (u: number) => (s.dir > 0 ? u : w - u);
  const run = w - gutter * 2 - 56;
  const at = (k: number) => gutter + 28 + run * k;
  const gap = Math.min(h * 0.27, 104);
  const R = Math.min(h * 0.2, run * 0.12, 62);
  const pot = at(0.86);
  const strand = (k: number) => (u: number): [number, number] => {
    const spread = smooth((u - at(0.08)) / (run * 0.16)) * (1 - smooth((u - at(0.54)) / (run * 0.18)));
    return [fx(u), mid + k * gap * spread];
  };
  const upper = line(
    s,
    plot(strand(0), at(0), pot - R, 60) +
      `A${R} ${R} 0 0 ${s.dir > 0 ? 1 : 0} ${fx(pot + R)} ${mid}L${fx(at(1))} ${mid}`
  );
  const branches = [-1, 1].map((k) => line(s, plot(strand(k), at(0.08), at(0.72), 70)));
  const lower = line(s, `M${fx(pot - R)} ${mid}A${R} ${R} 0 0 ${s.dir > 0 ? 0 : 1} ${fx(pot + R)} ${mid}`);

  const clip = el(s.g, "clipPath", { id: "rumi-pot" });
  el(clip, "circle", { cx: fx(pot), cy: mid, r: R - s.stroke * 1.6 });
  const water = el(s.g, "rect", {
    x: fx(pot) - R,
    width: R * 2,
    height: R * 2,
    y: mid + R,
    class: "solid",
    "clip-path": "url(#rumi-pot)",
  });
  const total = words(s, "₦12,000");
  put(total, fx(pot), mid + R + 34);

  const people = ["Tobi", "Amina", "Dayo"].map((name, i) => ({
    k: i - 1,
    start: 0.2 + i * 0.75,
    tag: words(s, `${name} ₦4,000`),
    dot: el(s.g, "circle", { r: s.stroke * 2.6, class: "solid" }),
  }));
  for (const p of people) {
    const [x, y] = strand(p.k)(at(0.39));
    put(p.tag, x, y - 18);
  }

  let clock = 0;
  let level = 0;
  return {
    paths: [upper, ...branches, lower],
    frame: ({ dt, drawn, still }) => {
      const on = smooth((drawn - 0.85) / 0.15);
      if (drawn >= 1) clock += dt;
      const c = still ? 6 : clock % 9;
      let paid = 0;
      for (const p of people) {
        const k = clamp((c - p.start) / 2.1, 0, 1);
        const e = k * k * (3 - 2 * k);
        const [x, y] = strand(p.k)(at(0) + (pot - R * 0.4 - at(0)) * e);
        put(p.dot, x, y);
        show(p.dot, on * (k > 0 && k < 1 ? 1 : 0));
        if (k === 1) paid++;
        show(p.tag, on);
      }
      const goal = c > 8 ? 0 : paid / 3;
      level = still ? 1 : level + (goal - level) * Math.min(1, dt * 7);
      water.setAttribute("y", String(r1(mid + R - level * R * 2)));
      total.textContent = level > 0.97 ? "Paid" : `₦${(Math.round(level * 3) * 4000).toLocaleString("en-NG")}`;
      show(total, on);
    },
  };
}

/** Vesper: a key on the line. Pressing one sends a wave down the rest of it. */
function vesper(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const size = clamp(Math.min(h * 0.42, w * 0.24), 84, 150);
  const x0 = gutter + 28;
  const x1 = w - gutter - 28;
  const kx = w < 720 ? w * 0.36 : w * 0.3;
  const string = new PluckedString(w < 720 ? 48 : 120);
  const half = size / 2;
  const c = size * 0.2;
  const path = line(s);
  const under = line(s);
  const cap = words(s, "V", "middle", "keycap");
  cap.style.fontSize = `${r1(size * 0.42)}px`;

  let push = 0;
  let speed = 0;
  let since = 0;
  let mine = false;
  let turn = 0;
  const press = (name: string) => {
    cap.textContent = name;
    speed = 620;
    since = 0;
  };
  return {
    paths: [path, under],
    frame: ({ dt, drawn, still }) => {
      if (!still && drawn >= 1) {
        since += dt;
        if (!mine && since > 1.5) press("VESPER"[turn++ % 6]);
        const step = Math.min(dt, 1 / 30);
        speed += (-push * 420 - speed * 15) * step;
        push += speed * step;
        string.head = push * 1.5;
        string.step(dt);
      }
      const y = mid + push;
      const l = kx - half;
      const r = kx + half;
      const joined = (u: number) => string.at(u) - string.head * (1 - u) ** 8 * (1 / 3);
      path.setAttribute(
        "d",
        `M${x0} ${mid}C${r1(x0 + (l - x0) * 0.6)} ${mid} ${r1(l - 30)} ${r1(y)} ${l} ${r1(y)}` +
          `V${r1(y - half + c)}Q${l} ${r1(y - half)} ${l + c} ${r1(y - half)}H${r - c}` +
          `Q${r} ${r1(y - half)} ${r} ${r1(y - half + c)}V${r1(y)}` +
          plot((u) => [r + u * (x1 - r), mid + joined(u)], 0, 1, 170).replace("M", "L")
      );
      under.setAttribute(
        "d",
        `M${l} ${r1(y)}V${r1(y + half - c)}Q${l} ${r1(y + half)} ${l + c} ${r1(y + half)}H${r - c}Q${r} ${r1(y + half)} ${r} ${r1(y + half - c)}V${r1(y)}`
      );
      put(cap, kx, y + size * 0.15);
      show(cap, still ? 1 : (drawn - 0.3) * 5);
    },
    tap: () => {
      mine = true;
      press("VESPER"[turn++ % 6]);
    },
    key: (name) => {
      mine = true;
      press(name);
    },
  };
}

/** Resonance: the line speaks. The pointer makes it louder. */
function resonance(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const x0 = gutter + 28;
  const x1 = w - gutter - 28;
  const fx = (u: number) => (s.dir > 0 ? u : w - u);
  const path = line(s);
  const peak = h * 0.4;
  let aim = 0;
  let loud = 0;
  let focus = 0.5;
  let focusAim = 0.5;
  return {
    paths: [path],
    frame: ({ t, dt, still }) => {
      loud += (aim - loud) * Math.min(1, dt * 5);
      focus += (focusAim - focus) * Math.min(1, dt * 6);
      aim *= 1 - Math.min(1, dt * 0.9);
      const time = still ? 1.4 : t;
      const wave = w < 720 ? 13 : 21;
      path.setAttribute(
        "d",
        plot(
          (u) => {
            const k = (u - x0) / (x1 - x0);
            const edge = smooth(k / 0.14) * smooth((1 - k) / 0.14);
            const phrase =
              0.2 +
              0.8 *
                Math.abs(
                  Math.sin(k * 9.5 - time * 1.15) * Math.sin(k * 4.1 + time * 0.62) +
                    0.35 * Math.sin(k * 23 - time * 2.1)
                );
            const near = Math.exp(-(((k - focus) / 0.16) ** 2)) * loud;
            const size = Math.min(1, phrase * (0.62 + near * 0.9) + near * 0.25);
            return [fx(u), mid + Math.sin((u / wave) * Math.PI) * peak * size * edge];
          },
          x0,
          x1,
          Math.round((x1 - x0) / (w < 720 ? 1.5 : 3))
        )
      );
    },
    move: (x) => {
      const u = s.dir > 0 ? x : w - x;
      focusAim = (u - x0) / (x1 - x0);
      aim = 1;
    },
    tap: () => {
      aim = 1;
    },
  };
}

/** Inventry: two orders reach the last item together. One gets it. */
function inventry(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const x0 = gutter + 28;
  const run = w - x0 * 2;
  const at = (k: number) => x0 + run * k;
  const gate = at(w < 720 ? 0.6 : 0.62);
  const R = clamp(Math.min(h * 0.17, run * 0.12), 30, 60);
  const low = Math.min(h * 0.27, 120);
  const bend = at(w < 720 ? 0.24 : 0.3);
  const top = line(s, `M${x0} ${mid}H${gate - R}A${R} ${R} 0 0 1 ${gate + R} ${mid}H${at(1)}`);
  const bottom = line(s, `M${gate - R} ${mid}A${R} ${R} 0 0 0 ${gate + R} ${mid}`);
  const second = (u: number): [number, number] => [
    u,
    mid + low * (1 - smooth((u - bend) / (gate - R * 1.5 - bend))),
  ];
  const stop = gate - R * 1.05;
  const side = line(s, plot(second, at(0.04), stop, 60));
  const disc = el(s.g, "circle", { cx: gate, cy: mid, r: R - s.stroke * 1.7, class: "solid" });
  const count = words(s, "1", "middle", "keycap");
  count.style.fontSize = `${r1(R * 0.95)}px`;
  put(count, gate, mid + R * 0.33);
  const note = words(s, "in stock");
  put(note, gate, mid - R - 18);
  const a = el(s.g, "circle", { r: s.stroke * 2.6, class: "solid" });
  const b = el(s.g, "circle", { r: s.stroke * 2.6, class: "solid" });
  const la = words(s, "Order A", "start");
  const lb = words(s, "Order B", "start");
  put(la, at(0.04), mid - 18);
  put(lb, at(0.04), mid + low - 18);
  const yes = words(s, "Approved");
  const no = words(s, "Out of stock", "start");
  put(yes, at(0.88), mid - 18);
  put(no, gate - R * 0.4, mid + R + 34);

  let clock = 0;
  return {
    paths: [top, side, bottom],
    frame: ({ dt, drawn, still }) => {
      const on = smooth((drawn - 0.85) / 0.15);
      if (drawn >= 1) clock += dt;
      const c = still ? 5 : clock % 7.5;
      const arrive = smooth((c - 0.5) / 1.7);
      const through = smooth((c - 2.7) / 1.3);
      const sold = c > 2.7 && c < 7;
      const ax = at(0.02) + (gate - at(0.02)) * arrive + (at(0.88) - gate) * through;
      put(a, ax, mid);
      show(a, Math.abs(ax - gate) < R ? 0 : on * Math.min(1, (7 - c) * 3));
      const back = c > 3.1 && !still ? Math.sin((c - 3.1) * 15) * Math.exp(-(c - 3.1) * 3.4) * 34 : 0;
      const [bx, by] = second(at(0.04) + (stop - R * 0.28 - at(0.04)) * arrive - Math.abs(back));
      put(b, bx, by);
      show(b, on * Math.min(1, (7 - c) * 3));
      count.textContent = sold ? "0" : "1";
      count.classList.toggle("flip", sold);
      show(disc, sold ? on : 0);
      for (const node of [count, note, la, lb]) show(node, on);
      show(yes, on * smooth((c - 3.7) * 3) * Math.min(1, (7 - c) * 3));
      show(no, on * smooth((c - 3.2) * 3) * Math.min(1, (7 - c) * 3));
    },
  };
}

/** Flow Batch Automator: files ride the line into a folder. */
function flow(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const x0 = gutter + 28;
  const run = w - x0 * 2;
  const fx = (u: number) => (s.dir > 0 ? u : w - u);
  const at = (k: number) => x0 + run * k;
  const fh = clamp(Math.min(h * 0.42, run * 0.3), 84, 170);
  const fw = fh * 1.3;
  const centre = at(w < 720 ? 0.74 : 0.76);
  const l = centre - fw / 2;
  const r = centre + fw / 2;
  const top = mid - fh / 2;
  const base = mid + fh / 2;
  // Drawn from the side the line arrives on; the tab always sits top left.
  const tab = fw * 0.36;
  const roof =
    s.dir > 0
      ? `V${top - 16}H${l + tab}L${l + tab + 16} ${top}H${r}V${mid}`
      : `V${top}H${w - r + tab + 16}L${w - r + tab} ${top - 16}H${w - r}V${mid}`;
  const path = line(s, `M${fx(x0)} ${mid}H${fx(l)}${roof}H${fx(at(1))}`);
  const under = line(s, `M${fx(l)} ${mid}V${base}H${fx(r)}V${mid}`);
  const side = clamp(fh * 0.27, 30, 44);
  const files = [0, 1, 2, 3].map(() => {
    const g = el(s.g, "g");
    el(g, "rect", {
      x: -side / 2,
      y: -side - s.stroke / 2,
      width: side,
      height: side,
      rx: 5,
      class: "tile",
      "stroke-width": s.stroke * 0.8,
    });
    el(g, "path", {
      d: `M${-side * 0.28} ${-side * 0.25}l${side * 0.2} ${-side * 0.28}l${side * 0.15} ${side * 0.16}l${side * 0.1} ${-side * 0.1}l${side * 0.13} ${side * 0.22}`,
      class: "stroke",
      "stroke-width": s.stroke * 0.6,
    });
    return g;
  });
  const count = words(s, "0", "middle", "keycap");
  count.style.fontSize = `${r1(fh * 0.34)}px`;
  put(count, fx(centre), mid + fh * 0.1);
  const note = words(s, "saved");
  put(note, fx(centre), mid + fh * 0.3);

  let clock = 0;
  return {
    paths: [path, under],
    frame: ({ dt, drawn, still }) => {
      const on = smooth((drawn - 0.85) / 0.15);
      if (drawn >= 1) clock += dt;
      const beat = 1.6;
      const travel = 4;
      const end = l - side * 0.62;
      files.forEach((file, i) => {
        const local = still ? i * 1.05 : clock - i * beat;
        const loop = beat * files.length;
        const k = local < 0 ? -1 : (local % loop) / travel;
        const glide = Math.min(k / 0.8, 1);
        const jump = clamp((k - 0.8) / 0.2, 0, 1);
        const x = at(0.01) + (end - at(0.01)) * glide + (centre - end) * jump;
        const y = mid - Math.sin(jump * Math.PI) * fh * 0.62 + jump * 10;
        const scale = 1 - smooth((jump - 0.45) / 0.55) * 0.9;
        put(file, fx(x), y, ` scale(${r1(scale * 10) / 10})`);
        show(file, k < 0 || k >= 1 ? 0 : on * Math.min(1, k * 12) * (1 - smooth((jump - 0.75) * 4)));
      });
      const saved = still ? 12 : Math.max(0, Math.floor((clock - travel) / beat) + 1);
      count.textContent = String(saved);
      show(count, on);
      show(note, on);
    },
  };
}

/** ResuMind: the line reads down the left column, then the right one. */
function resumind(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h / 2;
  const x0 = gutter + 28;
  const x1 = w - x0;
  const rows = 5;
  const gap = Math.min((h * 0.66) / (rows - 1), (x1 - x0) * 0.11, 58);
  const space = Math.max(gap + 22, Math.min((x1 - x0) * 0.1, 84));
  const col = Math.min((x1 - x0) * 0.27, 260);
  const left = w / 2 - space / 2 - col;
  const right = w / 2 + space / 2;
  const top = mid - (gap * (rows - 1)) / 2;
  const base = top + gap * (rows - 1);
  const q = gap / 2;
  const column = (x: number) => {
    let d = "";
    for (let i = 0; i < rows; i++) {
      const y = top + i * gap;
      const right = i % 2 === 0;
      d += `H${right ? x + col : x}`;
      if (i < rows - 1) d += `A${q} ${q} 0 0 ${right ? 1 : 0} ${right ? x + col : x} ${y + gap}`;
    }
    return d;
  };
  const middle = w / 2;
  const path = line(
    s,
    `M${x0} ${mid}C${(x0 + left) / 2} ${mid} ${(x0 + left) / 2} ${top} ${left} ${top}` +
      column(left) +
      `C${middle + space * 0.2} ${base} ${middle - space * 0.2} ${top} ${right} ${top}` +
      column(right) +
      `C${(x1 + right + col) / 2} ${base} ${(x1 + right + col) / 2} ${mid} ${x1} ${mid}`
  );
  const reader = el(s.g, "circle", { r: s.stroke * 2.6, class: "solid" });
  let clock = 0;
  let total = 0;
  return {
    paths: [path],
    frame: ({ dt, drawn, still }) => {
      if (drawn < 1 || still) return show(reader, 0);
      total ||= path.getTotalLength();
      clock += dt;
      const k = (clock % 8) / 7.2;
      const p = path.getPointAtLength(clamp(k, 0, 1) * total);
      put(reader, p.x, p.y);
      show(reader, Math.min(1, k * 14) * Math.min(1, Math.max(0, (1 - k) * 14)));
    },
  };
}

const TOOLS = [
  "TypeScript", "React", "Next.js", "Python", "Django", "PostgreSQL", "Convex", "Tailwind CSS", "Node.js", "Vercel",
];

/** About: the string again, with the everyday tools sitting on it. */
function tools(s: Stage): Figure {
  const { w, h, gutter } = s;
  const mid = h * 0.6;
  const x0 = gutter + 28;
  const span = w - x0 * 2;
  const fx = (u: number) => (s.dir > 0 ? u : w - u);
  const string = new PluckedString(110);
  const path = line(s);
  const size = w < 720 ? 17 : clamp(w * 0.02, 20, 32);
  const riders: { node: SVGTextElement; u: number; delay: number }[] = [];
  const measured = TOOLS.map((name) => {
    const node = words(s, name, "middle", "tool");
    node.style.fontSize = `${size}px`;
    return { node, width: node.getComputedTextLength() };
  });
  const min = size * 0.9;
  let used = 0;
  const kept = measured.filter(({ node, width }) => {
    if (used + width + min > span) {
      node.remove();
      return false;
    }
    used += width + min;
    return true;
  });
  const pad = (span - used + min * kept.length) / kept.length;
  let x = pad / 2;
  kept.forEach(({ node, width }, i) => {
    const centre = x + width / 2;
    riders.push({ node, u: s.dir > 0 ? centre / span : 1 - centre / span, delay: i });
    x += width + pad;
  });
  let next = 2;
  return {
    paths: [path],
    frame: ({ t, dt, drawn, still }) => {
      if (!still && drawn >= 1) {
        string.step(dt);
        next -= dt;
        if (next < 0) {
          next = 4.5;
          string.pluck(0.15 + ((t * 0.37) % 0.7), -26, 0.05);
        }
      }
      path.setAttribute("d", plot((u) => [fx(x0 + u * span), mid + string.at(u)], 0, 1, 160));
      for (const { node, u } of riders) {
        const drop = still ? 0 : (1 - smooth((drawn * 1.16 - u) * 7)) * -60;
        put(
          node,
          fx(x0 + u * span),
          mid + string.at(u) - size * 0.42 + drop,
          ` rotate(${r1(string.tilt(u, span) * s.dir)})`
        );
        show(node, still ? 1 : (drawn * 1.16 - u) * 9);
      }
    },
    move: (px, y, fromY) => {
      const u = ((s.dir > 0 ? px : w - px) - x0) / span;
      const top = mid + string.at(u);
      if ((fromY - top) * (y - top) < 0) string.pluck(u, clamp((y - fromY) * 1.6, -44, 44));
    },
    tap: (px) => string.pluck(((s.dir > 0 ? px : w - px) - x0) / span, -36),
  };
}

/** The line loops once and leaves as a paper plane, under the email address. */
function end(s: Stage): Figure {
  const { w, h, gutter } = s;
  const y = h * END_LINE;
  const x0 = gutter + 28;
  const size = w < 720 ? 34 : 58;
  const stop = w - gutter - size;
  const r = Math.min(h * 0.3, w * 0.09);
  const turn = x0 + (stop - x0) * 0.52;
  const top = y - r * 2;
  const path = line(
    s,
    `M${x0} ${y}H${turn - r}C${turn + r * 0.8} ${y} ${turn + r * 1.5} ${top} ${turn} ${top}` +
      `C${turn - r * 1.5} ${top} ${turn - r * 0.8} ${y} ${turn + r} ${y}` +
      `C${turn + (stop - turn) * 0.62} ${y} ${stop - size * 1.6} ${y - r * 0.5} ${stop} ${y - r * 1.5}`
  );
  const plane = el(s.g, "g");
  el(plane, "path", {
    d: "M0 0L-0.95 -0.46L-0.68 0L-0.95 0.46ZM0 0H-0.68",
    transform: `scale(${size})`,
    class: "tile",
    "stroke-width": s.stroke * 0.8,
    "vector-effect": "non-scaling-stroke",
  });
  const total = path.getTotalLength();
  return {
    paths: [path],
    frame: ({ t, drawn, still }) => {
      const at = drawn * total;
      const tip = path.getPointAtLength(at);
      const back = path.getPointAtLength(Math.max(0, at - 6));
      const angle = at < 6 ? 0 : (Math.atan2(tip.y - back.y, tip.x - back.x) * 180) / Math.PI;
      const sway = drawn >= 1 && !still ? Math.sin(t * 1.8) * 3 : 0;
      // The nose sits ahead of the tip, so the line meets the fold of the plane.
      put(plane, tip.x, tip.y, ` rotate(${r1(angle + sway)}) translate(${r1(size * 0.68)} 0)`);
      show(plane, drawn * 12);
    },
  };
}

/** Where the last line starts, as a share of its figure's height. */
const END_LINE = 0.78;

export const FIGURES = {
  hero,
  rumi,
  vesper,
  resonance,
  inventry,
  "flow-batch-automator": flow,
  resumind,
  tools,
  end,
} as const;

export type FigureName = keyof typeof FIGURES;

/** Height, inside a figure of height h, at which the line enters and leaves. */
export function lineHeight(name: FigureName, w: number, h: number) {
  if (name === "hero") {
    const tall = astronautHeight(w, h);
    return h - (ASTRONAUT.height - ASTRONAUT.seat) * (tall / ASTRONAUT.height) - 12;
  }
  if (name === "end") return h * END_LINE;
  return name === "tools" ? h * 0.6 : h / 2;
}
