import { solid } from "./kit.js";
const C = { base: "#FF5F57", shade: "#D63B35", light: "#FFE1DF" };
const A = { base: "#C6D2E6", shade: "#97A7C2" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner); a point's third number is its own radius.
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(p[2] ?? r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// Outline of a thick polyline (w wide), mitred at the bends, square at the ends.
const band = (pts, w) => {
  const h = w / 2, L = [], R = [];
  const nrm = (u, v) => { const dx = v[0] - u[0], dy = v[1] - u[1], l = Math.hypot(dx, dy); return [-dy / l, dx / l]; };
  pts.forEach((p, i) => {
    const a = pts[i - 1], b = pts[i + 1];
    let n = a ? nrm(a, p) : nrm(p, b), k = 1;
    if (a && b) {
      const n1 = nrm(a, p), n2 = nrm(p, b), m = [n1[0] + n2[0], n1[1] + n2[1]], l = Math.hypot(m[0], m[1]);
      n = [m[0] / l, m[1] / l];
      k = 1 / (n[0] * n1[0] + n[1] * n1[1]);
    }
    L.push([p[0] + n[0] * h * k, p[1] + n[1] * h * k]);
    R.push([p[0] - n[0] * h * k, p[1] - n[1] * h * k]);
  });
  return [...L, ...R.reverse()];
};
// A push pin, tilted like one stuck in a board: a fat plastic head and a steel needle.
const tilt = (pts) => pts.map(([x, y, r]) => { const a = (20 * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a), u = x - 24, v = y - 24; return [24 + (u * c - v * s) * 0.88, 24.5 + (u * s + v * c) * 0.88, r]; });
const HEAD = round(tilt([[13.5, 1.5], [34.5, 1.5], [34.5, 8.5], [31.5, 9.5], [32.5, 19.5], [38, 24.5], [38, 30.5], [10, 30.5], [10, 24.5], [15.5, 19.5], [16.5, 9.5], [13.5, 8.5]]), 2.6);
const NEEDLE = round(tilt([[21.4, 27], [26.6, 27], [26.6, 41], [24, 46.5], [21.4, 41]]), 1.6);
const SLASH = round(band([[7, 8], [41, 42]], 5.4), 2.6);
export default {
  name: "unpin", label: "Unpin", group: "Cursors & actions", story: "Pin pops out from behind the slash", color: C.base, accent: A.base, body: "plastic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pin">${solid(NEEDLE, A, 1.2)}${solid(HEAD, C, 1.6)}</g>
  <g data-part="slash"><path d="${SLASH}" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="pin"><path d="${NEEDLE}"/><path d="${HEAD}"/></g>
  <g data-part="slash"><path class="gap" d="${SLASH}"/><path d="${SLASH}"/></g>`,
  line: `
  <g data-part="pin"><path class="s ac" d="${NEEDLE}"/><path class="s" d="${HEAD}"/></g>
  <g data-part="slash"><path class="s lt" d="${SLASH}"/></g>`,
  parts: { pin: null, slash: null },
  motion: [
    { verb: "slide", part: "pin", by: [1, -2.7], hold: 300, material: "none", sfx: "pop" },
    { verb: "pop", part: "slash", scale: 1.12, tone: "none", sfx: "none", delay: 60 },
  ],
  pen: { 0: "M22.66 28.2 L17.81 41.16", 1: [9.2, 6.8], 2: "M7.92 8.92 L40.08 41.08" },
};
