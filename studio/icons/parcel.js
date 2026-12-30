import { solid, gloss } from "./kit.js";
const C = { base: "#E3A469", shade: "#B9783F", light: "#F7D9B3", tape: "#F6E2B0", label: "#FBF8F2", ink: "#9A9AA6" };
// Cardboard parcel from the front: flap seam across the top, packing tape down the middle, address label.
const BOX = "M9 10 H39 A3 3 0 0 1 42 13 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 V13 A3 3 0 0 1 9 10 Z";
const TAPE_TOP = "M20 9 H28 V20 H20 Z";
const TAPE_END = "M20 20 H28 V27.5 L26 26.5 L24 27.5 L22 26.5 L20 27.5 Z";
const LABEL = "M28.5 30 H36.5 A1.5 1.5 0 0 1 38 31.5 V37.5 A1.5 1.5 0 0 1 36.5 39 H28.5 A1.5 1.5 0 0 1 27 37.5 V31.5 A1.5 1.5 0 0 1 28.5 30 Z";
export default {
  name: "parcel", label: "Parcel", group: "Shopping", story: "Packing tape rips off the box", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="parcel">
    ${solid(BOX, C, 1.6)}
    <rect x="6" y="18.6" width="36" height="1.8" fill="${C.shade}" opacity=".55"/>
    <path d="${LABEL}" fill="${C.label}"/>
    <rect class="dt" x="29" y="32.2" width="6" height="1.4" rx=".7" fill="${C.ink}"/><rect class="dt" x="29" y="35.2" width="4" height="1.4" rx=".7" fill="${C.ink}"/>
    ${gloss(9, 12.5, 8)}
    <g data-part="tapeTop"><path d="${TAPE_TOP}" fill="${C.tape}"/></g>
    <g data-part="tapeEnd"><path d="${TAPE_END}" fill="${C.tape}"/><rect class="dt" x="20" y="20" width="8" height="1" fill="${C.shade}" opacity=".35"/></g>
  </g>
</svg>`,
  glyph: `
  <g data-part="parcel">
    <path d="${BOX}"/>
    <rect class="ko dt" x="6" y="18.4" width="14" height="1.6"/><rect class="ko dt" x="28" y="18.4" width="14" height="1.6"/>
    <path class="ko" d="${LABEL}"/>
    <g data-part="tapeTop"><path class="ko" d="${TAPE_TOP}"/></g>
    <g data-part="tapeEnd"><path class="ko" d="${TAPE_END}"/></g>
  </g>`,
  line: `
  <g data-part="parcel">
    <path class="s" d="${BOX}"/>
    <path d="M7 19.5 H20 M28 19.5 H41"/>
    <path class="s lt" d="${LABEL}"/>
    <g data-part="tapeTop"><path class="s lt" d="${TAPE_TOP}"/></g>
    <g data-part="tapeEnd"><path class="s lt" d="${TAPE_END}"/></g>
  </g>`,
  parts: { parcel: null, tapeTop: "parcel", tapeEnd: "parcel" },
  motion: [{ verb: "tear", a: "tapeTop", b: "tapeEnd", whole: "parcel", hingeA: [24, 9], hingeB: [28, 20], angleA: -1, angleB: -28, driftB: [2, -1] }],
  pen: { 0: [46.4, 7.4] },
};
