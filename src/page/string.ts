/** A plucked string: a row of points that pull on their neighbours. */
export class PluckedString {
  readonly y: Float32Array;
  private readonly v: Float32Array;
  private readonly n: number;
  /** Lets one end be moved by something else, such as a pressed key. */
  head = 0;

  constructor(points = 90) {
    this.n = points;
    this.y = new Float32Array(points);
    this.v = new Float32Array(points);
  }

  /** Pushes the string at t (0 to 1) by some pixels, spread over a small bump. */
  pluck(t: number, amount: number, spread = 0.05) {
    for (let i = 1; i < this.n - 1; i++) {
      const d = (i / (this.n - 1) - t) / spread;
      this.y[i] += amount * Math.exp(-d * d);
    }
  }

  step(dt: number) {
    const { y, v, n } = this;
    const sub = 6;
    const h = Math.min(dt, 1 / 30) / sub;
    const tension = 5200 * (n / 90) ** 2;
    for (let s = 0; s < sub; s++) {
      y[0] = this.head;
      for (let i = 1; i < n - 1; i++) {
        const pull = y[i - 1] + y[i + 1] - 2 * y[i];
        v[i] += (pull * tension - y[i] * 26 - v[i] * 2.1) * h;
      }
      for (let i = 1; i < n - 1; i++) y[i] += v[i] * h;
    }
  }

  at(t: number) {
    const f = Math.max(0, Math.min(1, t)) * (this.n - 1);
    const i = Math.min(this.n - 2, Math.floor(f));
    return this.y[i] + (this.y[i + 1] - this.y[i]) * (f - i);
  }

  /** Lean, in degrees, of something sitting on the string at t. */
  tilt(t: number, length: number) {
    const d = 0.03;
    return (Math.atan2(this.at(t + d) - this.at(t - d), length * d * 2) * 180) / Math.PI;
  }
}
