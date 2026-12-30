import { solid, gloss } from "./kit.js";
const C = { base: "#22B8E6", shade: "#1590BA", light: "#D9F4FD" };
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
// A loop of two arrows: the top one runs right, the bottom one runs back left.
const TOP = round(arrow([[7.5, 27], [7.5, 14], [30.5, 14]], 6.8, 7, 8), 2.8);
const BOTTOM = round(arrow([[40.5, 21], [40.5, 34], [17.5, 34]], 6.8, 7, 8), 2.8);
export default {
  name: "repeat", label: "Repeat", group: "Media controls", story: "Loop arrows circle once around", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="loop">${solid(TOP, C, 1.4)}${solid(BOTTOM, C, 1.4)}${gloss(12, 11.6, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="loop"><path d="${TOP}"/><path d="${BOTTOM}"/></g>`,
  line: `
  <g data-part="loop"><path class="s" d="${TOP}"/><path class="s" d="${BOTTOM}"/></g>`,
  parts: { loop: null },
  motion: [{ verb: "spin", part: "loop", pivot: [24, 24], turns: 1, dir: 1, duration: 850, sound: "whoosh" }],
  pen: { 0: "M35.94 14 L7.5 14 L7.5 25.7 M31.26 19.9 L35.94 14 L31.26 8.09", 1: "M12.06 34 L40.5 34 L40.5 22.3 M16.74 28.1 L12.06 34 L16.74 39.91" },
};
