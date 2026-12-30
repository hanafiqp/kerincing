import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF" };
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
// A ring that starts thin and ends fat and round: the usual "please wait" circle. Runs clockwise.
const comet = (cx, cy, r, w0, w1, from = -70, sweep = 290) => {
  const at = (rad, a) => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  const out = [], inn = [], n = 24;
  for (let i = 0; i <= n; i++) { const a = from + (sweep * i) / n, h = (w0 + ((w1 - w0) * i) / n) / 2; out.push(at(r + h, a)); inn.unshift(at(r - h, a)); }
  const cap = (a, h, s) => [30, 60, 90, 120, 150].map((t) => { const [x, y] = at(r + s * h * Math.cos((t * Math.PI) / 180), a), u = ((a + 90) * Math.PI) / 180, d = s * h * Math.sin((t * Math.PI) / 180); return [x + d * Math.cos(u), y + d * Math.sin(u)]; });
  return round([...out, ...cap(from + sweep, w1 / 2, 1), ...inn, ...cap(from, w0 / 2, -1)], 9);
};
const RING = comet(24, 24, 14.4, 4, 11);
export default {
  name: "loader-spinner", label: "Loader", group: "Cursors & actions", story: "Ring whirls round while you wait", color: C.base, body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ring">${solid(RING, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="ring"><path d="${RING}"/></g>`,
  line: `
  <g data-part="ring"><path class="s" d="${RING}"/></g>`,
  parts: { ring: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 24], turns: 2, duration: 1300, sound: "whoosh", sfx: "loop" },
  ],
  pen: { 0: [11, 7.4] },
};
