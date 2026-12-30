import { solid } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5A3DD6", light: "#ECE6FF", bar: "#FF7A45", barShade: "#D9551F", next: "#2ED3A6" };
const f = (n) => +n.toFixed(2);
const round = (pts, r) => pts.map((p, i) => { // polygon with every corner rounded
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, la / 2, lb / 2);
  return `${i ? "L" : "M"}${f(p[0] + ((a[0] - p[0]) * k) / la)} ${f(p[1] + ((a[1] - p[1]) * k) / la)} Q${f(p[0])} ${f(p[1])} ${f(p[0] + ((b[0] - p[0]) * k) / lb)} ${f(p[1] + ((b[1] - p[1]) * k) / lb)}`;
}).join(" ") + " Z";
// A fat capital A: middle x, top, foot, half width, half width of the tip, thickness of a leg, crossbar from..to.
const letterA = (x, top, foot, w, tip, leg, bar0, bar1, r) => {
  const k = (w - tip) / (foot - top), inner = (y) => w - leg - (foot - y) * k;
  const apex = foot - (w - leg) / k;
  return {
    body: round([[x - tip, top], [x + tip, top], [x + w, foot], [x + w - leg, foot], [x + inner(bar1), bar1], [x - inner(bar1), bar1], [x - w + leg, foot], [x - w, foot]], r),
    hole: round([[x, apex], [x + inner(bar0), bar0], [x - inner(bar0), bar0]], r * 0.35),
  };
};
const A = letterA(24, 4, 33, 15.5, 4, 7.6, 21, 26.8, 2);
const BAR = "M9 37 H39 A3.5 3.5 0 0 1 39 44 H9 A3.5 3.5 0 0 1 9 37 Z";
// The next color runs along the bar in three stretches.
const RUN = [
  ["run1", "M9 38 H17 V43 H9 A2.5 2.5 0 0 1 9 38 Z"],
  ["run2", "M16.5 38 H31.5 V43 H16.5 Z"],
  ["run3", "M31 38 H39 A2.5 2.5 0 0 1 39 43 H31 Z"],
];
const run = (attrs) => RUN.map(([n, d]) => `<path data-part="${n}" ${attrs} d="${d}" opacity="0"/>`).join("");
export default {
  name: "text-color", label: "Text color", group: "Text format", story: "A new color runs along the bar", color: C.base, accent: C.bar, glowColor: C.next,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter">${solid(A.body, C)}<path d="${A.hole}" fill="${C.light}"/></g>
  <g data-part="bar">${solid(BAR, { base: C.bar, shade: C.barShade }, 1.4)}${run(`fill="${C.next}"`)}</g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${A.body}"/><path class="ko" d="${A.hole}"/></g>
  <g data-part="bar"><path d="${BAR}"/>${run(`class="lit"`)}</g>`,
  line: `
  <g data-part="letter"><path class="s" d="${A.body}"/><path class="s lt" d="${A.hole}"/></g>
  <g data-part="bar"><path class="s ac" d="${BAR}"/>${run(`class="lit"`)}</g>`,
  parts: { letter: null, bar: null, run1: "bar", run2: "bar", run3: "bar" },
  motion: [
    { verb: "light", sequence: ["run1", "run2", "run3"], fill: true, hold: 260, tone: "none", sfx: "bubble" },
    { verb: "pop", part: "letter", scale: 1.1, origin: "50% 100%", tone: "none", delay: 760 },
  ],
  pen: { 0: [15.8, 7.2], 2: "M41.2 40.5 L6.8 40.5" },
};
