// A sound as one line. A second of sound has thousands of waves, which drawn in full is a solid
// block. So the line keeps what the eye can use: how loud each moment is, and more waves for a
// brighter sound. While the sound plays, it turns into the real signal at the speakers.
import { scope } from "../../../studio/audio.js";
import { calm, sharp } from "./string.js";

export const POINTS = 480;
export function shape(buffer, n = POINTS) {
  const l = buffer.getChannelData(0), r = buffer.getChannelData(1), bins = 150, loud = new Float32Array(bins);
  let energy = 0, change = 0, before = 0, peak = 0;
  for (let i = 0; i < l.length; i++) {
    const v = (l[i] + r[i]) / 2, b = Math.min(bins - 1, Math.floor((i / l.length) * bins));
    energy += v * v;
    change += (v - before) ** 2;
    before = v;
    if (Math.abs(v) > loud[b]) loud[b] = Math.abs(v);
    if (loud[b] > peak) peak = loud[b];
  }
  // Leave off the silence after the end.
  let last = bins - 1;
  while (last > 12 && loud[last] < peak * 0.012) last--;
  const hz = energy ? (Math.sqrt(change / energy) * buffer.sampleRate) / (2 * Math.PI) : 0;
  const waves = 22 + 34 * Math.max(0, Math.min(1, Math.log2(Math.max(hz, 200) / 200) / 5));
  const y = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), x = t * last, b = Math.floor(x), level = loud[b] + ((loud[b + 1] ?? 0) - loud[b]) * (x - b);
    y[i] = Math.sin(t * waves * 2 * Math.PI) * level ** 0.75 * Math.min(1, t * 40, (1 - t) * 12);
  }
  return { y, peak: peak ** 0.75 || 1, seconds: ((last + 1) / bins) * buffer.duration };
}
export const linePath = ({ y, peak }, w, h) => {
  const step = 2, pts = [];
  for (let i = 0; i < y.length; i += step) pts.push(`${((i / (y.length - 1)) * w).toFixed(1)} ${(h / 2 - (y[i] / peak) * (h / 2 - 1.5)).toFixed(1)}`);
  return `M${pts.join("L")}`;
};

export class Line {
  constructor(canvas, { color = "#17181c", played = "#c8323a", width = 1.75 } = {}) {
    Object.assign(this, { canvas, color, played, width, y: new Float32Array(POINTS), v: new Float32Array(POINTS), goal: new Float32Array(POINTS), start: 0, ms: 0, running: false });
    this.g = sharp(canvas, () => this.g && this.draw());
  }
  // scale: how loud full height is. Leave it out to fill the height.
  set({ y, peak }, { scale } = {}) {
    for (let i = 0; i < POINTS; i++) this.goal[i] = y[i] / (scale ?? peak);
    if (calm.matches) { this.y.set(this.goal); this.draw(); } else this.run();
  }
  play(seconds) {
    this.start = performance.now();
    this.ms = seconds * 1000;
    if (!calm.matches) this.run();
  }
  run() {
    if (this.running) return;
    this.running = true;
    const tick = () => {
      if (!this.canvas.isConnected) return (this.running = false);
      const now = performance.now() - this.start, playing = this.ms && now < this.ms, live = playing && scope();
      let moving = playing;
      if (live) {
        this.data ??= new Float32Array(live.fftSize);
        live.getFloatTimeDomainData(this.data);
        let from = 0; // start on a rising crossing, so the picture stands still
        while (from < 900 && !(this.data[from] <= 0 && this.data[from + 1] > 0)) from++;
        for (let i = 0; i < POINTS; i++) {
          const t = i / (POINTS - 1), near = Math.exp(-(((t - now / this.ms) / 0.16) ** 2)); // live around the playhead
          const to = this.goal[i] * (1 - near) + this.data[from + (i >> 1)] * 2.6 * near;
          this.y[i] += (to - this.y[i]) * 0.45;
          this.v[i] = 0;
        }
      } else {
        for (let i = 0; i < POINTS; i++) { // springs to its new shape, a little late toward the right
          this.v[i] = (this.v[i] + (this.goal[i] - this.y[i]) * 0.085) * 0.8;
          this.y[i] += this.v[i];
          if (Math.abs(this.v[i]) > 0.001 || Math.abs(this.goal[i] - this.y[i]) > 0.002) moving = true;
        }
      }
      this.draw(playing ? now / this.ms : 0);
      if (moving) requestAnimationFrame(tick);
      else this.running = false;
    };
    requestAnimationFrame(tick);
  }
  draw(done = 0) {
    const { g, canvas, y } = this, w = canvas.clientWidth, h = canvas.clientHeight, half = h / 2 - 2;
    const stroke = (from, to, color) => {
      if (to - from < 2) return;
      g.beginPath();
      for (let i = from; i < to; i++) g.lineTo((i / (POINTS - 1)) * w, h / 2 - Math.max(-1, Math.min(1, y[i])) * half);
      g.strokeStyle = color;
      g.stroke();
    };
    g.clearRect(0, 0, w, h);
    g.lineWidth = this.width;
    g.lineJoin = "round";
    const cut = Math.round(done * POINTS);
    stroke(Math.max(0, cut - 1), POINTS, this.color);
    stroke(0, cut, this.played);
    if (done) {
      const i = Math.min(POINTS - 1, cut);
      g.beginPath();
      g.arc((i / (POINTS - 1)) * w, h / 2 - Math.max(-1, Math.min(1, y[i])) * half, 4, 0, 7);
      g.fillStyle = this.played;
      g.fill();
    }
  }
}
