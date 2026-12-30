import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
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
// Two fat chevrons pointing right: LEAD is in front, TAIL follows.
const TAIL = round(band([[9.7, 8.4], [20.7, 24], [9.7, 39.6]], 8.2), 2.4);
const LEAD = round(band([[25.7, 8.4], [36.7, 24], [25.7, 39.6]], 8.2), 2.4);
export default {
  name: "chevrons-right", label: "Chevrons right", group: "Chevrons & corners", story: "Two chevrons skip right, one after the other", color: C.base, body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tail">${solid(TAIL, C, 1.6)}</g>
  <g data-part="lead">${solid(LEAD, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="tail"><path d="${TAIL}"/></g>
  <g data-part="lead"><path d="${LEAD}"/></g>`,
  line: `
  <g data-part="tail"><path class="s" d="${TAIL}"/></g>
  <g data-part="lead"><path class="s" d="${LEAD}"/></g>`,
  parts: { tail: null, lead: null },
  motion: [
    { verb: "slide", part: "lead", by: [3.6, 0], hold: 330, material: "switch", sfx: "leap" },
    { verb: "slide", sfx: "none", part: "tail", by: [3.6, 0], hold: 110, material: "switch", delay: 110 },
  ],
  pen: { 0: "M10.45 38.54 L20.69 24 L10.45 9.46", 1: "M26.45 38.54 L36.69 24 L26.45 9.46" },
};
