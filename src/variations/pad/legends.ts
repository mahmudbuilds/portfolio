import type { KeyId } from "./keys";

type Draw = (c: CanvasRenderingContext2D) => void;

const path = (c: CanvasRenderingContext2D, points: number[][], close = false) => {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
  c.stroke();
};

/** Symbols on a 100 by 100 grid, one per key. */
const SYMBOLS: Record<KeyId, Draw> = {
  // A pot in three equal shares
  rumi: (c) => {
    c.beginPath();
    c.arc(50, 50, 32, 0, Math.PI * 2);
    c.stroke();
    for (const a of [-90, 30, 150]) {
      const r = (a * Math.PI) / 180;
      path(c, [[50, 50], [50 + Math.cos(r) * 32, 50 + Math.sin(r) * 32]]);
    }
  },
  // A command prompt
  vesper: (c) => {
    path(c, [[24, 30], [46, 50], [24, 70]]);
    path(c, [[54, 72], [78, 72]]);
  },
  // A voice
  resonance: (c) => {
    [16, 42, 62, 30, 50, 20].forEach((h, i) => path(c, [[17 + i * 13.2, 50 - h / 2], [17 + i * 13.2, 50 + h / 2]]));
  },
  // A box
  inventry: (c) => {
    path(c, [[50, 17], [80, 33], [80, 67], [50, 83], [20, 67], [20, 33]], true);
    path(c, [[20, 33], [50, 49], [80, 33]]);
    path(c, [[50, 49], [50, 83]]);
  },
  // A page set in two columns
  resumind: (c) => {
    c.strokeRect(22, 16, 56, 68);
    for (const y of [36, 50, 64]) {
      path(c, [[33, y], [45, y]]);
      path(c, [[55, y], [67, y]]);
    }
  },
  // Straight to disk
  "flow-batch-automator": (c) => {
    path(c, [[50, 16], [50, 58]]);
    path(c, [[32, 42], [50, 60], [68, 42]]);
    path(c, [[20, 64], [20, 82], [80, 82], [80, 64]]);
  },
  me: (c) => {
    c.beginPath();
    c.arc(50, 34, 16, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(50, 86, 31, Math.PI * 1.06, Math.PI * 1.94);
    c.stroke();
  },
  mail: (c) => {
    c.strokeRect(17, 26, 66, 48);
    path(c, [[18, 28], [50, 54], [82, 28]]);
  },
};

export function drawLegend(id: KeyId, index: number, cap: string, ink: string) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const c = canvas.getContext("2d")!;
  c.fillStyle = cap;
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = c.strokeStyle = ink;
  c.font = '500 52px "Barlow", sans-serif';
  c.fillText(String(index + 1), 92, 138);
  c.translate(256 - 115, 268 - 115);
  c.scale(2.3, 2.3);
  c.lineWidth = 7;
  c.lineCap = c.lineJoin = "round";
  SYMBOLS[id](c);
  return canvas;
}
