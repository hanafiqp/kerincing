import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const A = { base: "#FFC21F", shade: "#DB9A00", light: "#FFF1C4" };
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
// The mouse pointer, tip at (x, y), k times its full size. Same shape in every cursor-* icon.
const pointer = (x, y, k) => round([[0, 0], [0, 32.5], [8.3, 26], [13.5, 38.5], [21.5, 35.1], [16.3, 22.9], [27, 22]].map(([a, b]) => [x + a * k, y + b * k]), 2.6 * k);
const POINTER = pointer(19, 17.2, 0.71);
// Three short rays around the tip.
const RAYS = [-82, -135, 172].map((deg) => {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180);
  return round(band([[18.5 + 5.6 * c, 16.7 + 5.6 * s], [18.5 + 14 * c, 16.7 + 14 * s]], 4.6), 2.2);
}).join(" ");
export default {
  name: "cursor-click", label: "Cursor click", group: "Cursors & actions", story: "Pointer clicks, sparks jump out", color: C.base, accent: A.base, body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays">${solid(RAYS, A, 1.6)}</g>
  <g data-part="pointer">${solid(POINTER, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="rays"><path d="${RAYS}"/></g>
  <g data-part="pointer"><path d="${POINTER}"/></g>`,
  line: `
  <g data-part="rays"><path class="s ac" d="${RAYS}"/></g>
  <g data-part="pointer"><path class="s" d="${POINTER}"/></g>`,
  parts: { rays: null, pointer: null },
  motion: [
    { verb: "slide", part: "pointer", by: [-2, -2], hold: 40, material: "switch", sfx: "key" },
    { verb: "pop", part: "rays", scale: 1.2, origin: "100% 100%", tone: "none", sfx: "none", delay: 90 },
  ],
  pen: { 1: [63.2, 6.2] },
};
