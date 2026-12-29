// A string you can pluck: a line of points where each is pulled toward its neighbours,
// so a push at one place runs out both ways and comes back off the ends.
export class Str {
  constructor(n = 96, { speed = 0.42, loss = 0.012 } = {}) {
    Object.assign(this, { n, k: speed, keep: 1 - loss, u: new Float32Array(n), v: new Float32Array(n) });
  }
  // Pull the string to height d at t (0..1). wide: how far along the pull reaches.
  hold(t, d, wide = 0.1) {
    for (let i = 1; i < this.n - 1; i++) {
      this.u[i] = d * Math.exp(-Math.abs(i / (this.n - 1) - t) / wide) * Math.min(1, i / 4, (this.n - 1 - i) / 4);
      this.v[i] = 0;
    }
  }
  pluck(t, d, wide = 0.035) {
    for (let i = 1; i < this.n - 1; i++) this.v[i] += d * 0.3 * Math.exp(-(((i / (this.n - 1) - t) / wide) ** 2));
  }
  step(times = 2) {
    const { u, v, n, k, keep } = this;
    for (let s = 0; s < times; s++) {
      for (let i = 1; i < n - 1; i++) v[i] = (v[i] + k * (u[i - 1] - 2 * u[i] + u[i + 1]) - 0.0004 * u[i]) * keep;
      for (let i = 1; i < n - 1; i++) u[i] += v[i];
    }
  }
  at(t) {
    const x = Math.max(0, Math.min(1, t)) * (this.n - 1), i = Math.min(this.n - 2, Math.floor(x));
    return this.u[i] + (this.u[i + 1] - this.u[i]) * (x - i);
  }
  get still() {
    for (let i = 1; i < this.n; i++) if (Math.abs(this.u[i]) > 0.08 || Math.abs(this.v[i]) > 0.04) return false;
    return true;
  }
}

export const calm = matchMedia("(prefers-reduced-motion: reduce)");

// A canvas that stays sharp and knows its own size in CSS pixels.
export function sharp(canvas, onSize) {
  const g = canvas.getContext("2d");
  const fit = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    onSize?.(w, h);
  };
  new ResizeObserver(fit).observe(canvas);
  fit();
  return g;
}

// A plain horizontal string along the bottom of an element: under the search box, under copied code.
export function underline(canvas, color = "#c8323a") {
  const s = new Str(72, { speed: 0.4, loss: 0.03 });
  let running = false, g;
  const draw = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    g.clearRect(0, 0, w, h);
    g.beginPath();
    for (let i = 0; i < s.n; i++) g.lineTo((i / (s.n - 1)) * w, h / 2 + Math.max(-h / 2 + 1, Math.min(h / 2 - 1, s.u[i])));
    g.strokeStyle = color;
    g.lineWidth = 1.5;
    g.stroke();
  };
  g = sharp(canvas, () => g && draw());
  draw();
  const tick = () => {
    s.step(2);
    draw();
    if (s.still) running = false;
    else requestAnimationFrame(tick);
  };
  return (t, d = 9) => {
    if (calm.matches) return;
    s.pluck(t, d);
    if (!running) { running = true; requestAnimationFrame(tick); }
  };
}
