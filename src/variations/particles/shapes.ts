/** Each shape fills an array with x, y, z for every particle, within about -1 to 1. */
type Put = (i: number, x: number, y: number, z: number) => void;
type Shape = (put: Put, count: number) => void;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;

const sphere: Shape = (put, count) => {
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.399963;
    put(i, Math.cos(a) * r, y, Math.sin(a) * r);
  }
};

/** Rumi: one ring cut into three equal shares. */
const shares: Shape = (put, count) => {
  for (let i = 0; i < count; i++) {
    const part = i % 3;
    const a = (part / 3) * TAU + rand(0.12, TAU / 3 - 0.12) - TAU / 4;
    const tube = Math.random() * TAU;
    const r = 0.74 + Math.cos(tube) * 0.24;
    const middle = ((part + 0.5) / 3) * TAU - TAU / 4;
    put(i, Math.cos(a) * r + Math.cos(middle) * 0.07, Math.sin(a) * r + Math.sin(middle) * 0.07, Math.sin(tube) * 0.24);
  }
};

/** Vesper: a keycap, seen from slightly above, with a caret on it. */
const keycap: Shape = (put, count) => {
  const tilt = 0.75;
  const turn = (i: number, x: number, y: number, z: number) =>
    put(i, x, y * Math.cos(tilt) - z * Math.sin(tilt), y * Math.sin(tilt) + z * Math.cos(tilt));
  for (let i = 0; i < count; i++) {
    const kind = Math.random();
    if (kind < 0.12) {
      const k = rand(-1, 1);
      turn(i, k * 0.22, 0.44, -Math.abs(k) * -0.22 - 0.1);
      continue;
    }
    // A square ring at height h, narrower at the top.
    const h = kind < 0.42 ? 1 : kind < 0.58 ? 0 : Math.random();
    const half = 0.86 - h * 0.26;
    const fill = kind < 0.24 ? Math.sqrt(Math.random()) : 1;
    const side = Math.floor(rand(0, 4));
    const along = rand(-1, 1);
    const p = [
      [along, 1],
      [along, -1],
      [1, along],
      [-1, along],
    ][side];
    // Soft corners.
    const soft = Math.min(1, 1.3 / Math.hypot(p[0], p[1]));
    turn(i, p[0] * half * fill * soft, h * 0.75 - 0.31, p[1] * half * fill * soft);
  }
};

/** Resonance: the bars of a voice recording. */
const voice: Shape = (put, count) => {
  const bars = 25;
  for (let i = 0; i < count; i++) {
    const b = i % bars;
    const k = (b / (bars - 1)) * 2 - 1;
    const tall = (0.14 + 0.8 * Math.abs(Math.sin(b * 1.9) * Math.cos(b * 0.7))) * (1 - k * k * 0.75);
    const a = Math.random() * TAU;
    put(i, k * 1.12 + Math.cos(a) * 0.022, rand(-tall, tall), Math.sin(a) * 0.022);
  }
};

/** Inventry: shelves of boxes with one gone. */
const boxes: Shape = (put, count) => {
  const cells: [number, number, number][] = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) if (!(x === 1 && y === 1 && z === 1)) cells.push([x, y, z]);
  const ry = 0.7;
  const rx = 0.5;
  for (let i = 0; i < count; i++) {
    const c = cells[i % cells.length];
    const p = [rand(-1, 1), rand(-1, 1), rand(-1, 1)];
    const flat = Math.floor(rand(0, 3));
    p[flat] = Math.sign(p[flat]);
    if (Math.random() < 0.75) p[(flat + 1) % 3] = Math.sign(p[(flat + 1) % 3]);
    const [x, y, z] = p.map((v, k) => c[k] * 0.46 + v * 0.18);
    const x1 = x * Math.cos(ry) + z * Math.sin(ry);
    const z1 = z * Math.cos(ry) - x * Math.sin(ry);
    put(i, x1, y * Math.cos(rx) - z1 * Math.sin(rx), y * Math.sin(rx) + z1 * Math.cos(rx));
  }
};

/** Flow Batch Automator: an arrow dropping into a tray. */
const download: Shape = (put, count) => {
  const strokes: [number, number, number, number][] = [
    [0, 0.95, 0, -0.25],
    [-0.42, 0.17, 0, -0.25],
    [0.42, 0.17, 0, -0.25],
    [-0.85, -0.2, -0.85, -0.8],
    [-0.85, -0.8, 0.85, -0.8],
    [0.85, -0.8, 0.85, -0.2],
  ];
  const lengths = strokes.map(([a, b, c, d]) => Math.hypot(c - a, d - b));
  const total = lengths.reduce((a, b) => a + b);
  for (let i = 0; i < count; i++) {
    let at = Math.random() * total;
    let s = 0;
    while (at > lengths[s] && s < strokes.length - 1) at -= lengths[s++];
    const [x0, y0, x1, y1] = strokes[s];
    const k = at / lengths[s];
    const a = Math.random() * TAU;
    const nx = -(y1 - y0) / lengths[s];
    const ny = (x1 - x0) / lengths[s];
    const r = 0.085;
    put(i, x0 + (x1 - x0) * k + nx * Math.cos(a) * r, y0 + (y1 - y0) * k + ny * Math.cos(a) * r, Math.sin(a) * r);
  }
};

/** ResuMind: a page with two columns of text. */
const page: Shape = (put, count) => {
  const rows = 9;
  for (let i = 0; i < count; i++) {
    const kind = Math.random();
    if (kind < 0.3) {
      const side = Math.floor(rand(0, 4));
      const k = rand(-1, 1);
      put(i, side < 2 ? k * 0.78 : side === 2 ? 0.78 : -0.78, side < 2 ? (side ? 1.02 : -1.02) : k * 1.02, rand(-0.02, 0.02));
    } else if (kind < 0.42) {
      put(i, rand(-0.6, 0.1), 0.78 + rand(-0.05, 0.05), 0);
    } else {
      const row = i % rows;
      const right = i % 2;
      const wide = 0.52 - ((row * 7 + right * 3) % 4) * 0.07;
      put(i, (right ? 0.08 : -0.6) + Math.random() * wide, 0.5 - row * 0.165 + rand(-0.018, 0.018), 0);
    }
  }
};

const globe: Shape = (put, count) => {
  const lean = 0.35;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * TAU;
    let x: number, y: number, z: number;
    if (i % 2) {
      y = Math.sin(((i % 9) - 4) * 0.34);
      const r = Math.sqrt(1 - y * y);
      [x, z] = [Math.cos(a) * r, Math.sin(a) * r];
    } else {
      const turn = ((i % 14) / 14) * Math.PI;
      y = Math.sin(a);
      [x, z] = [Math.cos(a) * Math.cos(turn), Math.cos(a) * Math.sin(turn)];
    }
    put(i, x * Math.cos(lean) - y * Math.sin(lean), x * Math.sin(lean) + y * Math.cos(lean), z);
  }
};

/** Contact: an @ sign, traced from the page's own typeface. */
const at: Shape = (put, count) => {
  const size = 220;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.font = `400 ${size * 0.86}px "Funnel Display", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("@", size / 2, size / 2);
  const { data } = ctx.getImageData(0, 0, size, size);
  const inked: number[] = [];
  for (let i = 0; i < size * size; i++) if (data[i * 4 + 3] > 120) inked.push(i);
  for (let i = 0; i < count; i++) {
    const p = inked[Math.floor(Math.random() * inked.length)] ?? 0;
    put(i, (((p % size) + Math.random()) / size - 0.5) * 2.4, -(Math.floor(p / size) / size - 0.5) * 2.4, rand(-0.08, 0.08));
  }
};

/** In page order: opening, six projects, about, contact. */
const ORDER: Shape[] = [sphere, shares, keycap, voice, boxes, download, page, globe, at];

export const VOICE_SHAPE = ORDER.indexOf(voice);

export function buildShapes(count: number) {
  return ORDER.map((shape) => {
    const out = new Float32Array(count * 3);
    shape((i, x, y, z) => out.set([x, y, z], i * 3), count);
    return out;
  });
}
