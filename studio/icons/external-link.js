import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF", arrow: "#FFB020", arrowShade: "#DB8A00" };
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
// A box left open at its top-right corner, and an arrow leaving through the opening.
const BOX = round(band([[21, 13.5], [8.5, 13.5], [8.5, 39.5], [34.5, 39.5], [34.5, 27]], 7), 2.6);
// Arrow drawn along +x from the origin, then turned to point up-right from (20, 28).
const S = [20, 28], L = Math.hypot(22.5, 22.5), u = [Math.SQRT1_2, -Math.SQRT1_2], v = [Math.SQRT1_2, Math.SQRT1_2];
const local = [[0, -3.7], [L - 12, -3.7], [L - 12, -9.5], [L, 0], [L - 12, 9.5], [L - 12, 3.7], [0, 3.7]];
const ARROW = round(local.map(([x, y]) => [S[0] + x * u[0] + y * v[0], S[1] + x * u[1] + y * v[1]]), 2.4);
export default {
  name: "external-link", label: "External link", group: "Arrows & navigation", story: "Arrow shoots out of the open box", color: C.base, accent: C.arrow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOX, C, 1.6)}
  <g data-part="arrow">${solid(ARROW, { base: C.arrow, shade: C.arrowShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <path d="${BOX}"/>
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  <path class="s" d="${BOX}"/>
  <g data-part="arrow"><path class="s ac" d="${ARROW}"/></g>`,
  parts: { arrow: null },
  motion: [{ verb: "slide", part: "arrow", by: [3, -3], hold: 280, material: "whoosh", sfx: "rise" }],
  pen: { 0: "M19.7 13.5 L8.5 13.5 L8.5 39.5 L34.5 39.5 L34.5 28.3", 1: "M20.92 27.08 L40.77 7.23 M40.61 18.79 L40.77 7.23 L29.21 7.39" },
};
