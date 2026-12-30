import { solid, gloss } from "./kit.js";
const C = { base: "#7C5CFF", shade: "#5A3DD6", light: "#E7E0FF", wood: "#FFB547", woodShade: "#D98E1F", sheet: "#FFF8EC", sheetShade: "#E8D9C0" };
// Side view: one frame (two posts, two rails), a bunk on each rail, pillows at the left.
// The frame is a single shape with the gap between the rails cut out.
const FRAME = "M4 7 A3 3 0 0 1 10 7 V20 H38 V7 A3 3 0 0 1 44 7 V42.5 A1.5 1.5 0 0 1 42.5 44 H39.5 A1.5 1.5 0 0 1 38 42.5 V41 H10 V42.5 A1.5 1.5 0 0 1 8.5 44 H5.5 A1.5 1.5 0 0 1 4 42.5 Z M10 25 V36 H38 V25 Z";
const PILLOW_T = "M15 13 H17 A2.5 2.5 0 0 1 19.5 15.5 V20 H12.5 V15.5 A2.5 2.5 0 0 1 15 13 Z";
const PILLOW_B = "M15 29 H17 A2.5 2.5 0 0 1 19.5 31.5 V36 H12.5 V31.5 A2.5 2.5 0 0 1 15 29 Z";
const BLANKET_B = "M22.5 28 H38 V36 H19.5 V31 A3 3 0 0 1 22.5 28 Z";
// Top bunk blanket: the foot end stays, the head end (flap) turns down over the line x=27.
const LOWER = "M28 12 H38 V20 H28 Z";
const FLAP = "M22.5 12 H28 V20 H19.5 V15 A3 3 0 0 1 22.5 12 Z";
export default {
  name: "bunk-bed", label: "Bunk bed", group: "Hotel room", story: "Top bunk blanket turns down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.wood, shade: C.woodShade }, 1.2).replace(/<path /g, '<path fill-rule="evenodd" ')}
  <rect class="dt" x="5.8" y="9" width="2" height="9" rx="1" fill="#fff" opacity=".4"/>
  ${solid(PILLOW_T, { base: C.sheet, shade: C.sheetShade }, 1)}
  ${solid(PILLOW_B, { base: C.sheet, shade: C.sheetShade }, 1)}
  ${solid(BLANKET_B, C, 1)}
  ${solid(LOWER, C, 1)}
  <rect class="dt" x="28" y="16" width="10" height="1.4" fill="${C.light}" opacity=".6"/>
  <g data-part="flap"><path d="${FLAP}" fill="${C.base}"/>${gloss(22.5, 13.5, 4)}</g>
  <g data-part="flapBack" opacity="0"><path d="${FLAP}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path fill-rule="evenodd" d="${FRAME}"/>
  <path class="gap" d="${PILLOW_T}"/><path d="${PILLOW_T}"/><path class="gap" d="${PILLOW_B}"/><path d="${PILLOW_B}"/>
  <path class="gap" d="${BLANKET_B}"/><path d="${BLANKET_B}"/><path class="gap" d="${LOWER}"/><path d="${LOWER}"/>
  <g data-part="flap"><path class="gap" d="${FLAP}"/><path d="${FLAP}"/></g>
  <g data-part="flapBack" opacity="0"><path class="gap" d="${FLAP}"/><path class="t2" d="${FLAP}"/></g>`,
  line: `
  <path class="s" fill-rule="evenodd" d="${FRAME}"/>
  <rect class="s lt" x="10" y="25" width="28" height="11"/><path class="s lt" d="${PILLOW_T}"/><path class="s lt" d="${PILLOW_B}"/>
  <path class="s" d="${BLANKET_B}"/><path class="s" d="${LOWER}"/>
  <g data-part="flap"><path class="s" d="${FLAP}"/></g>
  <g data-part="flapBack" opacity="0"><path class="s lt" d="${FLAP}"/></g>`,
  parts: { flap: null, flapBack: null },
  motion: [{ verb: "open", part: "flap", hinge: [28, 16], mode: "fold", axis: "x", fold: -0.9, back: "flapBack", hold: 480, material: "soft", sfx: "rustle" }],
  pen: { 4: [5.6, 5.6] },
};
