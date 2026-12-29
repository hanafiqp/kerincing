// The outline of a sound as an SVG path: for each step along x, the loudest moment up and down.
// scale: how tall full height is; left out, the loudest moment fills it.
export function wavePath(buffer, width, height, { steps = width / 2, scale } = {}) {
  const l = buffer.getChannelData(0), r = buffer.getChannelData(1), n = l.length / steps, up = [], down = [];
  let peak = 0;
  for (let i = 0; i < steps; i++) {
    let hi = 0, lo = 0;
    for (let j = Math.floor(i * n); j < (i + 1) * n && j < l.length; j++) {
      const v = (l[j] + r[j]) / 2;
      if (v > hi) hi = v; else if (v < lo) lo = v;
    }
    peak = Math.max(peak, hi, -lo);
    up.push(hi);
    down.push(lo);
  }
  const k = (height / 2 - 1) / (scale ?? (peak || 1)), mid = height / 2, x = (i) => ((i / (steps - 1)) * width).toFixed(1);
  // Never thinner than a hairline, so silence still shows as a line.
  return `M${up.map((v, i) => `${x(i)} ${(mid - Math.max(v * k, 0.6)).toFixed(1)}`).join("L")}L${down.map((v, i) => `${x(i)} ${(mid - Math.min(v * k, -0.6)).toFixed(1)}`).reverse().join("L")}Z`;
}
