import { solid } from "./kit.js";
const C = { base: "#FF7A45", shade: "#DB5A26", light: "#FFE0D1", wood: "#D9A066", leaf: "#5CC35A", leafShade: "#3E9E40" };
const f = (v) => +v.toFixed(2);
// Leaf rake held at a slant: a fan of four spread tines down-left, a long handle up-right.
// The fan is drawn around A (deg, SVG y-down): tine ends at r1, V-shaped gaps cut back to rv.
const A = [27, 19], r0 = 3.5, rv = 15, r1 = 22.5, a0 = 88, TINE = 18.5, GAP = 6.7;
const P = (r, a) => [f(A[0] + r * Math.cos((a * Math.PI) / 180)), f(A[1] + r * Math.sin((a * Math.PI) / 180))];
const pt = (r, a) => P(r, a).join(" ");
const starts = [0, 1, 2, 3].map((i) => a0 + i * (TINE + GAP)), a1 = starts[3] + TINE;
const FAN = `M${pt(r0, a0)} L` + starts.map((s) => `${pt(r1, s)} A${r1} ${r1} 0 0 1 ${pt(r1, s + TINE)}`)
  .reduce((d, tine, i) => d + ` L${pt(rv, starts[i] - GAP / 2)} L` + tine) + ` L${pt(r0, a1)} A${r0} ${r0} 0 0 0 ${pt(r0, a0)} Z`;
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const HANDLE = bar(23.5, 22.5, 40.5, 5.5, 4.2);
const LEAF = "M31 42.5 Q32 34 43.5 33.5 Q42.5 43 31 42.5 Z";
export default {
  name: "rake", label: "Rake", group: "Garden", story: "Rake scrapes back, a leaf hops", color: C.base, accent: C.leaf,
  face: { part: "rake", x: 18.5, y: 27.5, s: 0.7 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rake">
    <path d="${HANDLE}" fill="${C.wood}"/>
    ${solid(FAN, C, 1.4)}</g>
  <g data-part="leaf"><path d="${LEAF}" fill="${C.leaf}"/>
    <path class="dt" d="M33 41 Q37 37 41.5 35" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="rake"><path d="${HANDLE}"/><path class="gap" d="${FAN}"/><path d="${FAN}"/></g>
  <g data-part="leaf"><path class="t2" d="${LEAF}"/></g>`,
  line: `
  <g data-part="rake"><path class="s lt" d="${HANDLE}"/><path class="s" d="${FAN}"/></g>
  <g data-part="leaf"><path class="s ac" d="${LEAF}"/></g>`,
  parts: { rake: null, leaf: null },
  motion: [
    { verb: "slide", sfx: "rasp", part: "rake", by: [3.5, -3.5], hold: 160 },
    { verb: "pop", part: "leaf", scale: 1.15, origin: "50% 100%", tone: "none", delay: 220 },
  ],
  pen: { 1: [6.8, 7.4] },
};
