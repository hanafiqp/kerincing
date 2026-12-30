import { solid, gloss } from "./kit.js";
const C = { base: "#2FB36E", shade: "#1F8A52", light: "#D4F5E2", sheet: "#FFF8EC", sheetShade: "#E8D9C0", leg: "#8A5A2B" };
// Front view of a sofa. The seat cushion is the folded mattress: it flips forward over the seat's front
// edge (towards the viewer, so down on screen) and shows the made bed on its other side.
const BACK = "M13 8 H35 A4 4 0 0 1 39 12 V27 H9 V12 A4 4 0 0 1 13 8 Z";
const ARM_L = "M8 17 A4 4 0 0 1 12 21 V34 A2 2 0 0 1 10 36 H6 A2 2 0 0 1 4 34 V21 A4 4 0 0 1 8 17 Z";
const ARM_R = "M40 17 A4 4 0 0 1 44 21 V34 A2 2 0 0 1 42 36 H38 A2 2 0 0 1 36 34 V21 A4 4 0 0 1 40 17 Z";
const BASE = "M12 27 H36 V34 H12 Z";
const SEAT = "M14 25 H34 A2 2 0 0 1 36 27 V34 H12 V27 A2 2 0 0 1 14 25 Z";
export default {
  name: "sofa-bed", label: "Sofa bed", group: "Hotel room", story: "Seat flips forward into a bed", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="35" width="3" height="4" rx="1" fill="${C.leg}"/><rect x="39" y="35" width="3" height="4" rx="1" fill="${C.leg}"/>
  ${solid(BACK, C, 1)}
  <rect class="dt" x="23.2" y="11" width="1.6" height="13" rx=".8" fill="${C.shade}" opacity=".6"/>
  <path d="${BASE}" fill="${C.shade}"/>
  <g data-part="seat"><path d="${SEAT}" fill="${C.base}"/>${gloss(15, 26.6, 12)}</g>
  <g data-part="bed" opacity="0"><path d="${SEAT}" fill="${C.sheet}"/>
    <path d="M14 25 H34 A2 2 0 0 1 36 27 V29.5 H12 V27 A2 2 0 0 1 14 25 Z" fill="${C.light}"/>
    <rect x="15" y="30.5" width="18" height="2.6" rx="1.3" fill="#fff"/></g>
  ${solid(ARM_L, C, 1.2)}${solid(ARM_R, C, 1.2)}
</svg>`,
  glyph: `
  <rect x="6" y="35" width="3" height="4" rx="1"/><rect x="39" y="35" width="3" height="4" rx="1"/>
  <path d="${BACK}"/><path class="ko" d="${BASE}"/>
  <g data-part="seat"><path class="gap" d="${SEAT}"/><path d="${SEAT}"/></g>
  <g data-part="bed" opacity="0"><path class="gap" d="${SEAT}"/><path class="t2" d="${SEAT}"/><rect class="ko" x="15" y="30" width="18" height="2.8" rx="1.4"/></g>
  <path class="gap" d="${ARM_L}"/><path d="${ARM_L}"/><path class="gap" d="${ARM_R}"/><path d="${ARM_R}"/>`,
  line: `
  <path class="s" d="${BACK}"/><path class="s" d="${BASE}"/>
  <g data-part="seat"><path class="s" d="${SEAT}"/></g>
  <g data-part="bed" opacity="0"><path class="s lt" d="${SEAT}"/><path class="s" d="M14 25 H34 A2 2 0 0 1 36 27 V29.5 H12 V27 A2 2 0 0 1 14 25 Z"/></g>
  <path class="s" d="${ARM_L}"/><path class="s" d="${ARM_R}"/>`,
  parts: { seat: null, bed: null },
  motion: [{ verb: "open", part: "seat", hinge: [24, 34], mode: "fold", axis: "y", fold: -0.95, back: "bed", hold: 650, material: "soft", sfx: "swoosh" }],
  pen: { 0: [13.4, 6.7], 1: "M13.3 30.5 L34.7 30.5", 4: "M13.3 27.25 L34.7 27.25" },
};
