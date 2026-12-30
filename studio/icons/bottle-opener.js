import { solid, gloss } from "./kit.js";
const C = { base: "#84CC16", shade: "#5E9A0B", light: "#EAF8CF", bottle: "#B5763C", bottleShade: "#85521F", cap: "#F2B53A", capShade: "#C98B14" };
// Flat bottle opener hooked under a crown cap on a bottle neck. The handle levers up and the cap pops off.
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const NECK = "M10 21 H16 V26 C16 29 20 30.5 20 35 V44 H6 V35 C6 30.5 10 29 10 26 Z";
const CAP = "M8 17.5 A1.5 1.5 0 0 1 9.5 16 H16.5 A1.5 1.5 0 0 1 18 17.5 V21.5 H8 Z";
const OPENER = bar(18.5, 20, 41, 9, 7.5);
const SLOT = bar(22.5, 17.8, 26.5, 15.9, 3.2);
export default {
  name: "bottle-opener", label: "Bottle opener", group: "Restaurant & bar", story: "Opener levers up, cap pops off", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(NECK, { base: C.bottle, shade: C.bottleShade }, 0)}
  <rect class="hl" x="8" y="33" width="1.8" height="8" rx=".9" fill="#fff" opacity=".35"/>
  <rect class="dt" x="6" y="36" width="14" height="5" fill="${C.light}" opacity=".8"/>
  <g data-part="opener">${solid(OPENER, C, 1.4)}
    <path d="${SLOT}" fill="${C.shade}"/>
    <circle class="dt" cx="37" cy="11" r="1.4" fill="${C.shade}"/></g>
  <g data-part="cap">${solid(CAP, { base: C.cap, shade: C.capShade }, 1)}
    <rect class="dt" x="9" y="19.6" width="8" height="1.4" fill="${C.capShade}"/></g>
</svg>`,
  glyph: `
  <path d="${NECK}"/>
  <g data-part="opener"><path class="gap" d="${OPENER}"/><path d="${OPENER}"/><path class="ko" d="${SLOT}"/></g>
  <g data-part="cap"><path class="gap" d="${CAP}"/><path d="${CAP}"/></g>`,
  line: `
  <path class="s lt" d="${NECK}"/>
  <g data-part="opener"><path class="s" d="${OPENER}"/><path class="s lt" d="${SLOT}"/></g>
  <g data-part="cap"><path class="s" d="${CAP}"/></g>`,
  parts: { opener: null, cap: null },
  motion: [
    { verb: "open", part: "opener", hinge: [17, 19], angle: -20, hold: 280, material: "hard" },
    { verb: "slide", sfx: "pop", part: "cap", by: [-3, -9], material: "none", hold: 260, delay: 160 },
  ],
  pen: { 0: [14.6, 5.6], 1: "M43.2 7.92 L16.3 21.08", 2: "M22.23 17.93 L26.77 15.77" },
};
