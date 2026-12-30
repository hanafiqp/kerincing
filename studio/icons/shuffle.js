import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE2CC" };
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
// One fat arrow along a polyline: a w-wide shaft with mitred bends, then a head
// (hw = half width of the head, hl = its length past the last point). One outline, no seams.
const arrow = (pts, w, hw, hl) => {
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
  const [a, b] = pts.slice(-2), n = nrm(a, b), u = [n[1], -n[0]];
  return [...L, [b[0] + n[0] * hw, b[1] + n[1] * hw], [b[0] + u[0] * hl, b[1] + u[1] * hl], [b[0] - n[0] * hw, b[1] - n[1] * hw], ...R.reverse()];
};
// Two lanes that cross in the middle and both end in a head on the right.
const DOWN = round(arrow([[4, 14], [14, 14], [29, 34], [34, 34]], 6, 6.5, 8.5), 2.4);
const UP = round(arrow([[4, 34], [14, 34], [29, 14], [34, 14]], 6, 6.5, 8.5), 2.4);
export default {
  name: "shuffle", label: "Shuffle", group: "Media controls", story: "Crossed arrows dash ahead like shuffled cards", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="down">${solid(DOWN, C, 1.4)}${gloss(5, 12.4, 7)}</g>
  <g data-part="up">${solid(UP, C, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="down"><path d="${DOWN}"/></g>
  <g data-part="up"><path class="gap" d="${UP}"/><path d="${UP}"/></g>`,
  line: `
  <g data-part="down"><path class="s" d="${DOWN}"/></g>
  <g data-part="up"><path class="s" d="${UP}"/></g>`,
  parts: { down: null, up: null },
  motion: [
    { verb: "slide", part: "down", by: [3, 0], hold: 160, sfx: "rustle" },
    { verb: "slide", part: "up", by: [3, 0], hold: 160, delay: 120, material: "none" },
  ],
  pen: { 0: "M5.5 14 H12.5 Q14.3 14 15.4 15.5 L27.4 32.5 Q28.5 34 30.3 34 H41 M35.8 28.8 L41 34 L35.8 39.2", 1: "M5.5 34 H12.5 Q14.3 34 15.4 32.5 L27.4 15.5 Q28.5 14 30.3 14 H41 M35.8 8.8 L41 14 L35.8 19.2" },
};
