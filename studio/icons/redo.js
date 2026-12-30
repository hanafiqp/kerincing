import { solid } from "./kit.js";
const C = { base: "#14B8A6", shade: "#0E8A7C", light: "#CCF5EF" };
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
// Points on a circle from angle a0 to a1 (degrees, 0 = right, 90 = down).
const arc = (cx, cy, r, a0, a1, step = 15) => {
  const n = Math.ceil(Math.abs(a1 - a0) / step);
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
};
// Hook arrow (undo's mirror): the head points right at the top, the band runs left,
// bends round a U and comes back along the bottom. One outline, no seams.
const HOOK = round([
  [43.5, 16], [31, 27.5], [31, 19.5],
  ...arc(20, 27, 7.5, -90, -270), [35, 34.5], [35, 41.5],
  ...arc(20, 27, 14.5, 90, 270), [31, 12.5], [31, 4.5],
], 2.4);
export default {
  name: "redo", label: "Redo", group: "Arrows & navigation", story: "Hook arrow whirls forward, clockwise", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hook">${solid(HOOK, C, 1.6)}
    <path class="hl" d="M18 15.6 A11 11 0 0 0 9.4 21.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="hook"><path d="${HOOK}"/></g>`,
  line: `
  <g data-part="hook"><path class="s" d="${HOOK}"/></g>`,
  parts: { hook: null },
  motion: [{ verb: "spin", part: "hook", pivot: [24.5, 23], turns: 1, dir: 1, duration: 700, sound: "whoosh", sfx: "loop" }],
};
