import { solid, gloss } from "./kit.js";
const C = { base: "#E6E9F8", shade: "#B3BAD8", lid: "#7A86E0", lidShade: "#5562C2" };
// Side view, facing right: tank at the back, bowl on a foot, lid on top.
const TANK = "M10 6 H15 A3 3 0 0 1 18 9 V26 H7 V9 A3 3 0 0 1 10 6 Z";
const BOWL = "M14 26 H39 A2 2 0 0 1 41 28 V29 C41 35 36 38 31 39 V42 H33 A1 1 0 0 1 34 43 V44 H17 V43 A1 1 0 0 1 18 42 H20 V38.5 C16.5 36.5 14 33 14 29 Z";
const LID = "M19 23 H39.5 A1.5 1.5 0 0 1 41 24.5 A1.5 1.5 0 0 1 39.5 26 H18 V24 A1 1 0 0 1 19 23 Z";
export default {
  name: "toilet", label: "Toilet", group: "Room", story: "Lid lifts, flush button pressed", color: C.lid,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect data-part="flush" x="10" y="3.8" width="5" height="2.8" rx="1.2" fill="${C.lid}"/>
  ${solid(BOWL, C, 1)}
  ${solid(TANK, C, 1)}${gloss(9, 9, 5)}
  <path class="dt" d="M21 29.5 C21 32 24 34 29 34 C33 34 36 32 37 29.5" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="lid">${solid(LID, { base: C.lid, shade: C.lidShade }, 1)}</g>
</svg>`,
  glyph: `
  <rect data-part="flush" x="10" y="3.8" width="5" height="2.8" rx="1.2"/>
  <path d="${BOWL}"/><path d="${TANK}"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <rect data-part="flush" class="s" x="10" y="3.5" width="5" height="3.5" rx="1.75"/>
  <path class="s lt" d="${BOWL}"/><path class="s lt" d="${TANK}"/>
  <path data-part="lid" class="s" d="M20 21.5 H38.75 A2.25 2.25 0 0 1 38.75 26 H18 V23.5 A2 2 0 0 1 20 21.5 Z"/>`,
  parts: { flush: null, lid: null },
  motion: [
    { verb: "open", part: "lid", hinge: [18.5, 24.5], angle: -78, hold: 900, material: "hard" },
    { verb: "press", part: "flush", depth: 1.6, delay: 450 },
  ],
  pen: { 1: [31.4, 6.6], 2: [12.8, 5.6], 3: "M39.7 23.75 L19.3 23.75" },
};
