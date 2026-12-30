import { solid } from "./kit.js";
const C = { base: "#20C4D8", shade: "#129AAD", light: "#D2F5FA", arrow: "#FF7A59", arrowShade: "#D9573A" };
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
// A pill-shaped bar.
const pill = (x, y, w, h) => { const r = h / 2; return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`; };
// A list sorted long to short, and a down arrow beside it.
const BARS = [["bar1", 24], ["bar2", 18], ["bar3", 12]].map(([n, w], i) => [n, pill(5, 7 + i * 13.3, w, 7.4)]);
const ARROW = round([[37, 41.5], [29.5, 29], [33, 29], [33, 6.5], [41, 6.5], [41, 29], [44.5, 29]], 2.4);
export default {
  name: "sort", label: "Sort", group: "Arrows & navigation", story: "Arrow drops, bars pop in turn", color: C.base, accent: C.arrow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${BARS.map(([n, d]) => `<g data-part="${n}">${solid(d, C, 1.4)}</g>`).join("")}
  <g data-part="arrow">${solid(ARROW, { base: C.arrow, shade: C.arrowShade }, 1.4)}</g>
</svg>`,
  glyph: `
  ${BARS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}
  <g data-part="arrow"><path d="${ARROW}"/></g>`,
  line: `
  ${BARS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}
  <g data-part="arrow"><path class="s ac" d="${ARROW}"/></g>`,
  parts: { bar1: null, bar2: null, bar3: null, arrow: null },
  motion: [
    { verb: "slide", part: "arrow", by: [0, 3.5], hold: 360, material: "none", sfx: "swap" },
    { verb: "pop", sfx: "none", part: "bar1", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 120 },
    { verb: "pop", sfx: "none", part: "bar2", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 220 },
    { verb: "pop", sfx: "none", part: "bar3", scale: 1.12, origin: "0% 50%", tone: "pop", delay: 320 },
  ],
  pen: { 0: "M27.7 10.7 L6.3 10.7", 1: "M21.7 24 L6.3 24", 2: "M15.7 37.3 L6.3 37.3", 3: "M37 38.97 L37 7.8 M30.51 30.22 L37 38.97 L43.49 30.22" },
};
