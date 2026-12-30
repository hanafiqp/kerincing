// Shared easings for studio motion.

// A CSS linear() easing that follows a damped spring, for natural overshoot.
export function spring({ stiffness = 180, damping = 12, points = 48 } = {}) {
  const w = Math.sqrt(stiffness);
  const z = damping / (2 * w);
  const f = (t) =>
    z < 1
      ? 1 - Math.exp(-z * w * t) * (Math.cos(w * Math.sqrt(1 - z * z) * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(w * Math.sqrt(1 - z * z) * t))
      : 1 - Math.exp(-w * t) * (1 + w * t);
  // Run until settled, then map that time onto 0..1. Test the decay
  // envelope, not the value: an underdamped curve crosses 1 mid-swing.
  const envelope = (t) => (z < 1 ? Math.exp(-z * w * t) / Math.sqrt(1 - z * z) : Math.abs(1 - f(t)));
  let end = 0.05;
  while (end < 4 && envelope(end) > 0.005) end += 0.01; // half a percent of the way: nobody sees the rest
  const out = [];
  for (let i = 0; i <= points; i++) out.push(f((end * i) / points).toFixed(4));
  out[points] = "1";
  return { easing: `linear(${out.join(", ")})`, duration: Math.round(end * 1000) };
}

export const ease = {
  out: "cubic-bezier(.22,1,.36,1)",
  in: "cubic-bezier(.55,0,1,.45)",
  inOut: "cubic-bezier(.65,0,.35,1)",
};
