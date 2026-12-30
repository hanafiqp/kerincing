import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF" };
const A = { base: "#FF8A3D", shade: "#DB6416", light: "#FFE6D3" };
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
// The mouse pointer, tip at (x, y), k times its full size. Same shape in every cursor-* icon.
const pointer = (x, y, k) => round([[0, 0], [0, 32.5], [8.3, 26], [13.5, 38.5], [21.5, 35.1], [16.3, 22.9], [27, 22]].map(([a, b]) => [x + a * k, y + b * k]), 2.6 * k);
// A ring that starts thin and ends fat and round: the usual "please wait" circle. Runs clockwise.
const comet = (cx, cy, r, w0, w1, from = -70, sweep = 290) => {
  const at = (rad, a) => [cx + rad * Math.cos((a * Math.PI) / 180), cy + rad * Math.sin((a * Math.PI) / 180)];
  const out = [], inn = [], n = 24;
  for (let i = 0; i <= n; i++) { const a = from + (sweep * i) / n, h = (w0 + ((w1 - w0) * i) / n) / 2; out.push(at(r + h, a)); inn.unshift(at(r - h, a)); }
  const cap = (a, h, s) => [30, 60, 90, 120, 150].map((t) => { const [x, y] = at(r + s * h * Math.cos((t * Math.PI) / 180), a), u = ((a + 90) * Math.PI) / 180, d = s * h * Math.sin((t * Math.PI) / 180); return [x + d * Math.cos(u), y + d * Math.sin(u)]; });
  return round([...out, ...cap(from + sweep, w1 / 2, 1), ...inn, ...cap(from, w0 / 2, -1)], 9);
};
const POINTER = pointer(5.5, 4.5, 0.74);
const RING = comet(34, 34, 7, 2.6, 6);
export default {
  name: "cursor-loading", label: "Cursor loading", group: "Cursors & actions", story: "The waiting ring turns beside the pointer", color: C.base, accent: A.base, body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pointer">${solid(POINTER, C, 1.6)}</g>
  <g data-part="ring">${solid(RING, A, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="pointer"><path d="${POINTER}"/></g>
  <g data-part="ring"><path d="${RING}"/></g>`,
  line: `
  <g data-part="pointer"><path class="s" d="${POINTER}"/></g>
  <g data-part="ring"><path class="s ac" d="${RING}"/></g>`,
  parts: { pointer: null, ring: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [34, 34], turns: 2, duration: 1200, sound: "whirr", sfx: "loop" },
  ],
  glass: { front: ["pointer"], back: ["ring"] },
  pen: { 0: [66.2, 6.2] },
};
