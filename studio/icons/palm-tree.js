import { solid } from "./kit.js";
const C = { base: "#2DB46A", shade: "#1E8A4E", light: "#C9F2DA", trunk: "#C98A4B", trunkShade: "#9C6532", sand: "#FFD98A", sandShade: "#E8B85C", nut: "#8A5A2B" };
// A curved trunk leaning right, from the sand up to the crown at (27, 14).
const TRUNK = "M17.5 41 C19 31 21 22 25 15.5 L29 16.5 C25.5 23 24 32 23.5 41 Z";
const SAND = "M7 44 A17 6.5 0 0 1 41 44 Z";
// Four fronds, each a curved leaf from the crown out to a drooping tip.
const FRONDS = [
  "M27 14 Q15 2 5 16 Q17 15 27 14 Z",
  "M27 14 Q20 1.5 10.5 5 Q23 12 27 14 Z",
  "M27 14 Q33 1.5 42.5 5 Q30 13 27 14 Z",
  "M27 14 Q38 4 44 17 Q36 15 27 14 Z",
];
const NUTS = "M22.2 18.3 A2.5 2.5 0 1 0 27.2 18.3 A2.5 2.5 0 1 0 22.2 18.3 Z M26.8 18.8 A2.5 2.5 0 1 0 31.8 18.8 A2.5 2.5 0 1 0 26.8 18.8 Z";
const RINGS = "M19.4 34 L23.8 34.6 M20.6 27.5 L24.8 28.4 M22.4 21.5 L26.4 22.6";
// Line layer (fun): fatter trunk, leaves and sand, no trunk rings, so color outweighs outline.
const TRUNK_L = "M16 41 C18 31 20 22 24 15 L30 16.5 C26.5 23 25 32 24.5 41 Z";
const SAND_L = "M5 44 A19 10 0 0 1 43 44 Z";
const FRONDS_L = [
  "M27 14 Q15 0 3 15 Q15 18 27 14 Z",
  "M27 14 Q20 -1 9 4 Q20 15 27 14 Z",
  "M27 14 Q34 -1 44 4 Q35 15 27 14 Z",
  "M27 14 Q40 1 45 16 Q37 18 27 14 Z",
];
export default {
  name: "palm-tree", label: "Palm tree", group: "Weather & nature", story: "Palm sways, fronds swish behind", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tree">
    <path d="${TRUNK}" fill="${C.trunk}"/>
    <path class="dt" d="${RINGS}" fill="none" stroke="${C.trunkShade}" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="fronds">
      ${FRONDS.map((d) => `<path class="sh" d="${d}" fill="${C.shade}" transform="translate(0 1.4)"/>`).join("")}
      ${FRONDS.map((d) => `<path d="${d}" fill="${C.base}"/>`).join("")}
      <path d="${NUTS}" fill="${C.nut}"/></g></g>
  ${solid(SAND, { base: C.sand, shade: C.sandShade }, 0)}
  <path class="dt" d="M14 42 H18 M29 41 H33" fill="none" stroke="${C.sandShade}" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="tree"><path d="${TRUNK}"/>
    <g data-part="fronds">${FRONDS.map((d) => `<path class="gap" d="${d}"/><path d="${d}"/>`).join("")}<path class="gap" d="${NUTS}"/><path class="t2" d="${NUTS}"/></g></g>
  <path class="gap" d="${SAND}"/><path d="${SAND}"/>`,
  line: `
  <g data-part="tree"><path class="s lt" d="${TRUNK_L}"/>
    <g data-part="fronds">${FRONDS_L.map((d) => `<path class="s" d="${d}"/>`).join("")}<circle class="s lt" cx="27" cy="17" r="3.2"/></g></g>
  <path class="s lt" d="${SAND_L}"/>`,
  parts: { tree: null, fronds: "tree" },
  motion: [{ verb: "ring", sfx: "rustle", part: "tree", pivot: [21, 41], amp: 4, cycles: 3, tone: "none", lag: { part: "fronds", pivot: [27, 14], amp: 9 } }],
  pen: { 0: [42.8, 5.6], 1: [35.6, 5.6], 2: "M25.79 13.44 L20.53 9.37 Q17.49 7.02 13.99 5.45 L10.48 3.87", 3: "M28.34 13.59 L33.95 9.03 Q36.55 6.92 39.65 5.66 L42.76 4.4", 6: "M6.01 40.5 L14.94 39.75 Q23.87 39 32.8 39.73 L41.98 40.47" },
};
