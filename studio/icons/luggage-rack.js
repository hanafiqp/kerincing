import { solid, gloss } from "./kit.js";
const C = { base: "#D98A45", shade: "#AD6526", light: "#FFE7CF", bag: "#3FB3E8", bagShade: "#1F8CC0", strap: "#FFF4E2" };
// Side view of a folding luggage stand: crossed legs, a top rail with webbing straps,
// and a suitcase set on it. The bag thumps down and the straps give a little.
const RAIL = "M8.5 21 H39.5 A2.5 2.5 0 0 1 42 23.5 V24.5 A2.5 2.5 0 0 1 39.5 27 H8.5 A2.5 2.5 0 0 1 6 24.5 V23.5 A2.5 2.5 0 0 1 8.5 21 Z";
const LEG_A = "M11.6 26.3 L15.4 21.7 L37.4 39.2 L33.6 43.8 Z";
const LEG_B = "M32.6 21.7 L36.4 26.3 L14.4 43.8 L10.6 39.2 Z";
const BAG = "M12.5 7 H35.5 A3.5 3.5 0 0 1 39 10.5 V21 H9 V10.5 A3.5 3.5 0 0 1 12.5 7 Z";
const HANDLE = "M20 7 V4.5 A2 2 0 0 1 22 2.5 H26 A2 2 0 0 1 28 4.5 V7 H25.8 V5 H22.2 V7 Z";
export default {
  name: "luggage-rack", label: "Luggage rack", group: "Hotel room", story: "Suitcase thumps down, straps flex", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEG_B, C, 1)}${solid(LEG_A, C, 1)}
  <circle class="dt" cx="24" cy="33.2" r="1.3" fill="${C.light}"/>
  <g data-part="top">${solid(RAIL, C, 1.2)}
    <rect class="dt" x="12" y="21" width="3" height="6" fill="${C.light}" opacity=".7"/><rect class="dt" x="22.5" y="21" width="3" height="6" fill="${C.light}" opacity=".7"/><rect class="dt" x="33" y="21" width="3" height="6" fill="${C.light}" opacity=".7"/></g>
  <g data-part="bag"><path d="${HANDLE}" fill="${C.bagShade}"/>
    ${solid(BAG, { base: C.bag, shade: C.bagShade }, 1)}
    <rect x="21.5" y="7" width="5" height="14" fill="${C.strap}"/>
    ${gloss(12, 8.6, 6)}</g>
</svg>`,
  glyph: `
  <path d="${LEG_B}"/><path class="gap" d="${LEG_A}"/><path d="${LEG_A}"/>
  <g data-part="top"><path class="gap" d="${RAIL}"/><path d="${RAIL}"/></g>
  <g data-part="bag"><path d="${HANDLE}"/><path class="gap" d="${BAG}"/><path d="${BAG}"/><rect class="ko" x="21.5" y="7" width="5" height="14"/></g>`,
  line: `
  <path class="s" d="${LEG_B}"/><path class="s" d="${LEG_A}"/>
  <g data-part="top"><path class="s" d="${RAIL}"/></g>
  <g data-part="bag"><path d="M21.2 7 V4.8 A1.8 1.8 0 0 1 23 3 H25 A1.8 1.8 0 0 1 26.8 4.8 V7"/>
    <path class="s lt" d="${BAG}"/></g>`,
  parts: { top: null, bag: null },
  motion: [{ verb: "press", part: "bag", depth: 3, squash: "top", sfx: "boing" }],
  pen: { 0: "M33.53 24.77 L13.47 40.73", 1: "M14.47 24.77 L34.53 40.73", 2: "M40.7 24 L7.3 24", 4: [27.2, 6.2] },
};
