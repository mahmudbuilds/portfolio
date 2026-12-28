import type { KeyId } from "./keys";

const W = 176;
const H = 44;
const DOT = 6;

/** The little dot-matrix screen: a name on the left, a moving picture on the right. */
export class DotDisplay {
  readonly canvas = document.createElement("canvas");
  private readonly small = document.createElement("canvas");
  private readonly c: CanvasRenderingContext2D;
  private readonly out: CanvasRenderingContext2D;
  private id: KeyId | null = null;
  private name = "";
  private since = 0;

  constructor() {
    this.small.width = W;
    this.small.height = H;
    this.canvas.width = W * DOT;
    this.canvas.height = H * DOT;
    this.c = this.small.getContext("2d", { willReadFrequently: true })!;
    this.out = this.canvas.getContext("2d")!;
  }

  set(id: KeyId | null, name: string, now: number) {
    this.id = id;
    this.name = name;
    this.since = now;
  }

  draw(now: number, still: boolean) {
    const { c, out } = this;
    const t = still ? 3 : now - this.since;
    c.fillStyle = "#000";
    c.fillRect(0, 0, W, H);
    c.fillStyle = c.strokeStyle = "#fff";
    c.lineWidth = 1.6;

    c.font = '600 20px "Barlow", sans-serif';
    c.textBaseline = "middle";
    const shown = this.name.slice(0, Math.ceil(t * 26));
    c.fillText(shown, 8, H / 2 + 1);

    c.save();
    c.translate(W - 66, 0);
    c.beginPath();
    c.rect(0, 0, 60, H);
    c.clip();
    this.picture(c, t);
    c.restore();

    const pixels = c.getImageData(0, 0, W, H).data;
    out.fillStyle = "#08090a";
    out.fillRect(0, 0, W * DOT, H * DOT);
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const v = pixels[(y * W + x) * 4];
        if (v < 70) continue;
        out.fillStyle = v > 150 ? "#f1efe8" : "#7d7c78";
        out.fillRect(x * DOT, y * DOT, DOT - 1, DOT - 1);
      }
    }
  }

  private picture(c: CanvasRenderingContext2D, t: number) {
    const mid = H / 2;
    switch (this.id) {
      case "rumi": {
        const level = Math.min(1, Math.floor((t % 5) * 1.1) / 3);
        c.strokeRect(20, 6, 24, 32);
        c.fillRect(23, 35 - 26 * level, 18, 26 * level);
        break;
      }
      case "vesper": {
        c.beginPath();
        for (let x = 0; x < 60; x++) {
          const y = mid + Math.sin(x * 0.42 - t * 9) * 15 * Math.exp(-x / 26);
          if (x) c.lineTo(x, y);
          else c.moveTo(x, y);
        }
        c.stroke();
        break;
      }
      case "resonance":
        for (let i = 0; i < 12; i++) {
          const h = 4 + 30 * Math.abs(Math.sin(i * 1.7 + t * 3) * Math.sin(i * 0.6 - t * 1.9));
          c.fillRect(i * 5 + 1, mid - h / 2, 3, h);
        }
        break;
      case "inventry": {
        const k = t % 3;
        const x = Math.min(24, k * 22);
        c.strokeRect(36, 10, 20, 24);
        if (k > 1.3) c.fillRect(39, 13, 14, 18);
        if (k <= 1.3) c.fillRect(x, 12, 6, 6);
        c.fillRect(Math.min(26, x), 27, 6, 6);
        break;
      }
      case "resumind": {
        const k = (t * 5) % 12;
        for (let i = 0; i < 10; i++) {
          const x = i < 5 ? 4 : 33;
          const w = i < k ? 23 : 5;
          c.fillRect(x, 7 + (i % 5) * 7, w, 2);
        }
        break;
      }
      case "flow-batch-automator": {
        const k = (t % 1.3) / 1.3;
        c.beginPath();
        c.moveTo(14, 27);
        c.lineTo(14, 38);
        c.lineTo(46, 38);
        c.lineTo(46, 27);
        c.stroke();
        c.fillRect(25, -10 + k * 42, 10, 10);
        break;
      }
      case "mail": {
        c.strokeRect(12, 11, 36, 24);
        c.beginPath();
        c.moveTo(12, 11);
        c.lineTo(30, 25 + Math.sin(t * 4) * 3);
        c.lineTo(48, 11);
        c.stroke();
        break;
      }
      default: {
        // Resting: a blinking pair of eyes.
        const shut = t % 3.4 > 3.2;
        const look = Math.round(Math.sin(t * 0.8) * 5);
        const h = shut ? 2 : 14;
        c.fillRect(14 + look, mid - h / 2, 9, h);
        c.fillRect(36 + look, mid - h / 2, 9, h);
      }
    }
  }
}
