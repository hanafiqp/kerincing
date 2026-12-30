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
// The mouse pointer, tip at (x, y), k times its full size. Same shape in every cursor-* icon.
const pointer = (x, y, k) => round([[0, 0], [0, 32.5], [8.3, 26], [13.5, 38.5], [21.5, 35.1], [16.3, 22.9], [27, 22]].map(([a, b]) => [x + a * k, y + b * k]), 2.6 * k);
const POINTER = pointer(10.5, 4.5, 1);
export default {
  name: "cursor-arrow", label: "Cursor", group: "Cursors & actions", story: "Pointer glides away and comes back", color: C.base, body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pointer">${solid(POINTER, C, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="pointer"><path d="${POINTER}"/></g>`,
  line: `
  <g data-part="pointer"><path class="s" d="${POINTER}"/></g>`,
  parts: { pointer: null },
  motion: [
    { verb: "slide", part: "pointer", by: [-4, -2], hold: 180, material: "whoosh", sfx: "glide" },
  ],
  pen: { 0: [89.6, 7.4] },
};
