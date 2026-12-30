import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661E", light: "#FFE6D2", water: "#3BB4F2", waterShade: "#1F8FD0" };
// A drawbridge: two stone towers standing in the water, two deck leaves meeting in the middle.
// The leaves lift on hinges at the towers to let a ship through.
const TL = "M4 42 V14 A4.5 4.5 0 0 1 13 14 V42 Z";
const TR = "M35 42 V14 A4.5 4.5 0 0 1 44 14 V42 Z";
const LEAF_L = "M13 23 H24 V29 H15.5 A2.5 2.5 0 0 1 13 26.5 Z";
const LEAF_R = "M24 23 H35 V26.5 A2.5 2.5 0 0 1 32.5 29 H24 Z";
const WATER = "M4 38 C8 36 12 36 16 38 C20 40 28 40 32 38 C36 36 40 36 44 38 V42 A2 2 0 0 1 42 44 H6 A2 2 0 0 1 4 42 Z";
export default {
  name: "bridge", label: "Bridge", group: "Maps & places", story: "Drawbridge leaves lift for a ship", color: C.base, accent: C.water,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="leafL">${solid(LEAF_L, C, 1.2)}</g>
  <g data-part="leafR">${solid(LEAF_R, C, 1.2)}</g>
  ${solid(TL, C, 1.4)}${solid(TR, C, 1.4)}
  <rect x="6.8" y="14" width="3.4" height="7" rx="1.7" fill="${C.light}"/><rect x="37.8" y="14" width="3.4" height="7" rx="1.7" fill="${C.light}"/>
  <path class="dt" d="M4 30 H13 M35 30 H44" stroke="${C.shade}" stroke-width="1.4"/>
  <path d="${WATER}" fill="${C.water}"/>
  <path class="dt" d="M14 41.5 H20 M28 41.5 H34" stroke="#fff" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>
  ${gloss(5.5, 24, 3)}${gloss(36.5, 24, 3)}
</svg>`,
  glyph: `
  <g data-part="leafL"><path d="${LEAF_L}"/></g>
  <g data-part="leafR"><path class="gap" d="${LEAF_R}"/><path d="${LEAF_R}"/></g>
  <path class="gap" d="${TL}"/><path d="${TL}"/><path class="gap" d="${TR}"/><path d="${TR}"/>
  <rect class="ko" x="6.8" y="14" width="3.4" height="7" rx="1.7"/><rect class="ko" x="37.8" y="14" width="3.4" height="7" rx="1.7"/>
  <path class="gap" d="${WATER}"/><path class="t2" d="${WATER}"/>`,
  line: `
  <g data-part="leafL"><path class="s" d="${LEAF_L}"/></g>
  <g data-part="leafR"><path class="s" d="${LEAF_R}"/></g>
  <path class="s" d="${TL}"/><path class="s" d="${TR}"/>
  <rect class="s lt" x="6.8" y="14" width="3.4" height="7" rx="1.7"/><rect class="s lt" x="37.8" y="14" width="3.4" height="7" rx="1.7"/>
  <path class="s ac" d="${WATER}"/>`,
  parts: { leafL: null, leafR: null },
  motion: [
    { verb: "open", part: "leafL", hinge: [13, 26], angle: -50, hold: 600, material: "hard", sfx: "ship-horn" },
    { verb: "open", part: "leafR", hinge: [35, 26], angle: 50, hold: 600, material: "hard", sfx: "none" },
  ],
  pen: { 2: [39.2, 6.2], 3: [44, 6.2], 4: "M8.5 15.3 L8.5 19.7", 5: "M39.5 15.3 L39.5 19.7", 6: "M5.16 40.83 L7.58 40.54 Q10 40.25 12.42 40.54 L17 41.08 Q24 41.92 31 41.08 L35.58 40.54 Q38 40.25 40.42 40.54 L42.84 40.83" },
};
