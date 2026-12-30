import { solid, gloss } from "./kit.js";
const C = { base: "#D6336C", shade: "#A61E4D", light: "#FFDEEB", sheet: "#FFF6F9", sheetShade: "#E9C6D4", wood: "#F59F00", woodShade: "#C47A00" };
// Side view, head at the left: tall headboard, low footboard, pillow, and a blanket whose head end turns down.
const HEAD = "M6.5 9 A2.5 2.5 0 0 1 9 11.5 V41 A1.5 1.5 0 0 1 7.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V11.5 A2.5 2.5 0 0 1 6.5 9 Z";
const FOOT = "M41.5 22 A2.5 2.5 0 0 1 44 24.5 V41 A1.5 1.5 0 0 1 42.5 42.5 H40.5 A1.5 1.5 0 0 1 39 41 V24.5 A2.5 2.5 0 0 1 41.5 22 Z";
const RAIL = "M8 33 H40 V37.5 H8 Z";
const MATTRESS = "M11 26 H37 A2 2 0 0 1 39 28 V33.5 H9 V28 A2 2 0 0 1 11 26 Z";
const PILLOW = "M13 19.5 H17.5 A3.5 3.5 0 0 1 21 23 V23.5 A3 3 0 0 1 18 26.5 H12.5 A3 3 0 0 1 9.5 23.5 V23 A3.5 3.5 0 0 1 13 19.5 Z";
// The blanket: the part that stays (foot end) and the flap (head end) that folds over the hinge line x=28.
const LOWER = "M28 23 H36 A3 3 0 0 1 39 26 V34.5 H28 Z";
const FLAP = "M22 23 H28 V34.5 H19 V26 A3 3 0 0 1 22 23 Z";
// Line layer (fun): headboard, rail and footboard are one frame outline, a little thicker, so color outweighs ink.
const FRAME_L = "M7 9 A3 3 0 0 1 10 12 V32 H38 V24 A3 3 0 0 1 44 24 V41 A1.5 1.5 0 0 1 42.5 42.5 H39.5 A1.5 1.5 0 0 1 38 41 V38 H10 V41 A1.5 1.5 0 0 1 8.5 42.5 H5.5 A1.5 1.5 0 0 1 4 41 V12 A3 3 0 0 1 7 9 Z";
const MATTRESS_L = "M12 26 H36 A2 2 0 0 1 38 28 V33.5 H10 V28 A2 2 0 0 1 12 26 Z";
export default {
  name: "bed", label: "Bed", group: "Housekeeping", story: "Blanket turns down, bed is ready", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${RAIL}" fill="${C.woodShade}"/>
  ${solid(MATTRESS, { base: C.sheet, shade: C.sheetShade }, 1)}
  ${solid(PILLOW, { base: "#fff", shade: C.sheetShade }, 1.2)}
  ${solid(HEAD, { base: C.wood, shade: C.woodShade }, 1.2)}
  ${solid(FOOT, { base: C.wood, shade: C.woodShade }, 1.2)}
  <rect class="dt" x="5.5" y="14" width="2" height="8" rx="1" fill="#fff" opacity=".4"/>
  ${solid(LOWER, C, 1.2)}
  <rect class="dt" x="28" y="29" width="11" height="1.6" fill="${C.light}" opacity=".6"/>
  <g data-part="flap"><path d="${FLAP}" fill="${C.base}"/><rect class="dt" x="19" y="29" width="9" height="1.6" fill="${C.light}" opacity=".6"/>${gloss(21, 24.6, 5)}</g>
  <g data-part="flapBack" opacity="0"><path d="${FLAP}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${RAIL}"/><path class="gap" d="${MATTRESS}"/><path d="${MATTRESS}"/>
  <path class="gap" d="${PILLOW}"/><path class="ko" d="${PILLOW}"/><rect class="ko" x="19.5" y="28" width="8.5" height="5.5"/>
  <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="gap" d="${FOOT}"/><path d="${FOOT}"/>
  <path class="gap" d="${LOWER}"/><path d="${LOWER}"/>
  <g data-part="flap"><path class="gap" d="${FLAP}"/><path d="${FLAP}"/></g>
  <g data-part="flapBack" opacity="0"><path class="gap" d="${FLAP}"/><path class="t2" d="${FLAP}"/></g>`,
  line: `
  <path class="s" d="${FRAME_L}"/><path class="s lt" d="${MATTRESS_L}"/><path class="s lt" d="${PILLOW}"/>
  <path class="s" d="${LOWER}"/>
  <g data-part="flap"><path class="s" d="${FLAP}"/></g>
  <g data-part="flapBack" opacity="0"><path class="s lt" d="${FLAP}"/></g>`,
  parts: { flap: null, flapBack: null },
  motion: [{ verb: "open", part: "flap", hinge: [28, 30], mode: "fold", axis: "x", fold: -0.85, back: "flapBack", hold: 420, material: "soft" }],
  pen: { 0: "M6.99 35 L41.02 35 M6.98 41.13 L7.03 10.31 M40.96 22.31 L41.04 41.13", 1: "M36.7 29.75 L11.3 29.75" },
};
