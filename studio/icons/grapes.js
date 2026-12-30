import { solid } from "./kit.js";
const C = { base: "#9B5CF0", shade: "#7340CC", light: "#E9DCFF", leaf: "#3DBE6E", leafShade: "#2A9557" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A bunch hangs from its stem: rows of 3, 2 and 1 grapes, back rows drawn first so front grapes overlap them.
const R = 5.6;
const BACK = [[14, 17], [24, 17], [34, 17], [19, 26.5]];
const FRONT = [29, 26.5];
const LOW = [24, 36];
const LEAF = "M25.5 9.5 Q30 3.5 38.5 5 Q35 12 25.5 9.5 Z";
export default {
  name: "grapes", label: "Grapes", group: "Fruits & vegetables", story: "Bunch sways on its stem, a grape pops", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bunch">
    <path d="M24 4.5 V12" fill="none" stroke="${C.leafShade}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${LEAF}" fill="${C.leaf}"/>
    ${BACK.map(([x, y]) => solid(disc(x, y, R), C, 1.2)).join("")}
    ${solid(disc(...FRONT, R), C, 1.2)}
    <g data-part="grape">${solid(disc(...LOW, R), C, 1.2)}<circle cx="22" cy="34" r="1.4" fill="#fff" opacity=".55"/></g>
    <circle class="dt" cx="12" cy="15" r="1.3" fill="#fff" opacity=".5"/><circle class="dt" cx="27" cy="24.5" r="1.3" fill="#fff" opacity=".5"/></g>
</svg>`,
  glyph: `
  <g data-part="bunch"><rect x="22.7" y="4" width="2.6" height="9" rx="1.3"/><path d="${LEAF}"/>
    ${BACK.map(([x, y]) => `<path d="${disc(x, y, R)}"/>`).join("")}
    <path class="gap" d="${disc(...FRONT, R)}"/><path d="${disc(...FRONT, R)}"/>
    <g data-part="grape"><path class="gap" d="${disc(...LOW, R)}"/><path d="${disc(...LOW, R)}"/></g></g>`,
  line: `
  <g data-part="bunch"><path d="M24 5 V11.5"/><path class="s ac" d="${LEAF}"/>
    ${BACK.map(([x, y]) => `<path class="s" d="${disc(x, y, R)}"/>`).join("")}
    <path class="s" d="${disc(...FRONT, R)}"/>
    <g data-part="grape"><path class="s" d="${disc(...LOW, R)}"/></g></g>`,
  parts: { bunch: null, grape: "bunch" },
  motion: [
    { verb: "ring", sfx: "rustle", part: "bunch", pivot: [24, 5], amp: 9, cycles: 2, tone: "none" },
    { verb: "pop", part: "grape", scale: 1.3, tone: "pop", delay: 380 },
  ],
  pen: { 1: "M37.4 5.85 L26.73 9.08" },
};
