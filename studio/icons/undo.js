import { solid } from "./kit.js";
const C = { base: "#FF6B5B", shade: "#D94A3D", light: "#FFDAD4" };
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
// Hook arrow: the head points left at the top, the band runs right,
// bends round a U and comes back along the bottom. One outline, no seams.
const HOOK = round([
  [4.5, 16], [17, 4.5], [17, 12.5],
  ...arc(28, 27, 14.5, -90, 90), [13, 41.5], [13, 34.5],
  ...arc(28, 27, 7.5, 90, -90), [17, 19.5], [17, 27.5],
], 2.4);
export default {
  name: "undo", label: "Undo", group: "Arrows & navigation", story: "Hook arrow whirls back, counter-clockwise", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hook">${solid(HOOK, C, 1.6)}
    <path class="hl" d="M30 15.6 A11 11 0 0 1 38.6 21.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="hook"><path d="${HOOK}"/></g>`,
  line: `
  <g data-part="hook"><path class="s" d="${HOOK}"/></g>`,
  parts: { hook: null },
  motion: [{ verb: "spin", part: "hook", pivot: [23.5, 23], turns: 1, dir: -1, duration: 700, sound: "whoosh", sfx: "loop" }],
  pen: { 0: "M6.89 15.68 L28.34 16.19 Q29.65 16.22 30.91 16.57 L31.01 16.6 Q32.17 16.92 33.23 17.5 Q34.28 18.08 35.15 18.92 L35.56 19.31 Q36.66 20.37 37.41 21.7 Q38.16 23.04 38.49 24.53 L38.54 24.74 Q38.88 26.24 38.77 27.77 L38.76 27.88 Q38.66 29.3 38.18 30.64 L38.14 30.75 Q37.71 31.98 36.97 33.06 Q36.24 34.14 35.27 35.02 Q34.28 35.92 33.11 36.53 L33.02 36.58 Q31.75 37.24 30.35 37.49 L29.7 37.6 Q27.64 37.97 25.55 37.98 L14.3 38 M16.04 6 L6.89 15.68 L15.57 25.79" },
};
