import { solid } from "./kit.js";
const C = { base: "#F06595", shade: "#CC3D70", light: "#FFE0EA" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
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
// Two fat chevrons pointing away from each other: the "open this up" sign.
const UP = round(band([[8, 19], [24, 10], [40, 19]], 7.4), 2.6);
const DOWN = round(band([[8, 29], [24, 38], [40, 29]], 7.4), 2.6);
export default {
  name: "chevron-expand", label: "Expand", group: "Arrows & navigation", story: "Chevrons spring apart, then close", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="up">${solid(UP, C, 1.6)}</g>
  <g data-part="down">${solid(DOWN, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="up"><path d="${UP}"/></g>
  <g data-part="down"><path d="${DOWN}"/></g>`,
  line: `
  <g data-part="up"><path class="s" d="${UP}"/></g>
  <g data-part="down"><path class="s" d="${DOWN}"/></g>`,
  parts: { up: null, down: null },
  motion: [
    { verb: "slide", part: "up", by: [0, -3], hold: 260, material: "switch", sfx: "grow" },
    { verb: "slide", part: "down", by: [0, 3], hold: 260, material: "switch", sfx: "none" },
  ],
  pen: { 0: "M38.87 18.36 L26.14 11.21 Q25.14 10.65 24 10.65 Q22.86 10.65 21.86 11.21 L9.13 18.36", 1: "M9.13 29.64 L21.86 36.79 Q22.86 37.35 24 37.35 Q25.14 37.35 26.14 36.79 L38.87 29.64" },
};
