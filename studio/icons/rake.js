import { solid } from "./kit.js";
const C = { base: "#FF7A45", shade: "#DB5A26", light: "#FFE0D1", wood: "#D9A066", leaf: "#5CC35A", leafShade: "#3E9E40" };
const f = (v) => +v.toFixed(2);
// Leaf rake held at a slant: a fan of tines down-left, a long wooden handle up-right.
// The fan is a ring sector around A, between radius r0 and r1, angles a0..a1 (deg, SVG y-down).
const A = [27, 19], r0 = 6, r1 = 22, a0 = 100, a1 = 170;
const P = (r, a) => [f(A[0] + r * Math.cos((a * Math.PI) / 180)), f(A[1] + r * Math.sin((a * Math.PI) / 180))];
const pt = (r, a) => P(r, a).join(" ");
const FAN = `M${pt(r0, a0)} L${pt(r1, a0)} A${r1} ${r1} 0 0 1 ${pt(r1, a1)} L${pt(r0, a1)} A${r0} ${r0} 0 0 0 ${pt(r0, a0)} Z`;
const TINES = [123, 147].map((a) => `M${pt(10, a)} L${pt(19.5, a)}`).join(" ");
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const HANDLE = [25.5, 20.5, 40.5, 5.5];
const LEAF = "M30 41.5 Q31 33 42.5 32.5 Q41.5 42 30 41.5 Z";
export default {
  name: "rake", label: "Rake", group: "Garden", story: "Rake scrapes back, a leaf hops", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rake">
    <path d="${bar(...HANDLE, 3)}" fill="${C.wood}"/>
    ${solid(FAN, C, 1.4)}
    <path class="dt" d="${[112, 135, 158].map((a) => `M${pt(9, a)} L${pt(20.5, a)}`).join(" ")}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
  <g data-part="leaf"><path d="${LEAF}" fill="${C.leaf}"/>
    <path class="dt" d="M32 40.5 Q36 36 40.5 34" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="rake"><path d="${bar(...HANDLE, 3)}"/><path class="gap" d="${FAN}"/><path d="${FAN}"/>
    ${[123, 147].map((a) => `<path class="ko dt" d="${bar(...P(10, a), ...P(19.5, a), 2)}"/>`).join("")}</g>
  <g data-part="leaf"><path class="t2" d="${LEAF}"/></g>`,
  line: `
  <g data-part="rake"><path d="M${HANDLE.slice(0, 2).join(" ")} L${HANDLE.slice(2).join(" ")}"/><path class="s" d="${FAN}"/><path class="dt" d="${TINES}"/></g>
  <g data-part="leaf"><path class="s ac" d="${LEAF}"/></g>`,
  parts: { rake: null, leaf: null },
  motion: [
    { verb: "slide", sfx: "rasp", part: "rake", by: [3.5, -3.5], hold: 160 },
    { verb: "pop", part: "leaf", scale: 1.35, origin: "50% 100%", tone: "none", delay: 220 },
  ],
};
