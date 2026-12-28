// Turns a physical spring into a CSS linear() easing, so Web Animations
// get real spring overshoot and settle without a JS frame loop.

const cache = new Map();

/**
 * spring({ stiffness, damping }) -> { easing, duration }
 * The easing goes 0 -> 1 with the spring's overshoot.
 */
export function spring({ stiffness = 180, damping = 12, mass = 1 } = {}) {
  const key = `${stiffness}/${damping}/${mass}`;
  if (cache.has(key)) return cache.get(key);
  const dt = 1 / 120;
  let x = 0;
  let v = 0;
  const samples = [0];
  let t = 0;
  for (; t < 3; t += dt) {
    const a = (-stiffness * (x - 1) - damping * v) / mass;
    v += a * dt;
    x += v * dt;
    samples.push(x);
    if (t > 0.1 && Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.01) break;
  }
  samples[samples.length - 1] = 1;
  // Keep about 60 points: enough for a smooth curve, short enough for CSS.
  const step = Math.max(1, Math.floor(samples.length / 60));
  const pts = samples.filter((_, i) => i % step === 0 || i === samples.length - 1);
  const out = { easing: `linear(${pts.map((p) => +p.toFixed(4)).join(", ")})`, duration: Math.round(t * 1000) };
  cache.set(key, out);
  return out;
}
