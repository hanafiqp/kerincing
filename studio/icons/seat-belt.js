import { solid, gloss } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2563D6", light: "#DCE9FF", metal: "#C9D3E3", metalShade: "#97A3B8" };
// Lap belt seen from above: the buckle sits on the left strap; the metal tongue on the right strap slides into it.
const BUCKLE = "M4 18 H8 V17 A5 5 0 0 1 13 12 H23 A5 5 0 0 1 28 17 V31 A5 5 0 0 1 23 36 H13 A5 5 0 0 1 8 31 V30 H4 Z";
const BUTTON = "M15 19 H21 A2 2 0 0 1 23 21 V27 A2 2 0 0 1 21 29 H15 A2 2 0 0 1 13 27 V21 A2 2 0 0 1 15 19 Z";
const TONGUE = "M32 18 H38 V30 H32 A2 2 0 0 1 30 28 V20 A2 2 0 0 1 32 18 Z";
const STRAP_R = "M37 16 H44 V32 H37 Z";
export default {
  name: "seat-belt", label: "Seat belt", group: "Airport", story: "Tongue clicks into the buckle", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tongue">
    <path d="${TONGUE}" fill="${C.metal}"/><rect class="dt" x="32" y="22.6" width="3.6" height="2.8" rx="1.4" fill="${C.metalShade}"/>
    ${solid(STRAP_R, C, 1.2)}<rect class="dt" x="39.5" y="16" width="1.4" height="16" fill="${C.shade}"/></g>
  <path class="sh" d="M4 18 H9 V30 H4 Z" fill="${C.shade}" transform="translate(0 1.2)"/><path d="M4 18 H9 V30 H4 Z" fill="${C.base}"/>
  ${solid("M13 12 H23 A5 5 0 0 1 28 17 V31 A5 5 0 0 1 23 36 H13 A5 5 0 0 1 8 31 V17 A5 5 0 0 1 13 12 Z", { base: C.metal, shade: C.metalShade }, 1.6)}
  <path d="${BUTTON}" fill="${C.base}"/>
  ${gloss(12, 14.5, 10)}
</svg>`,
  glyph: `
  <g data-part="tongue"><path d="${TONGUE}"/><rect class="ko dt" x="32" y="22.6" width="3.6" height="2.8" rx="1.4"/>
    <path class="gap" d="${STRAP_R}"/><path d="${STRAP_R}"/></g>
  <path class="gap" d="${BUCKLE}"/><path d="${BUCKLE}"/><path class="ko" d="${BUTTON}"/>`,
  line: `
  <g data-part="tongue"><path class="s lt" d="${TONGUE}"/><path class="s" d="${STRAP_R}"/></g>
  <path class="s" d="${BUCKLE}"/><path class="s lt" d="${BUTTON}"/>`,
  parts: { tongue: null },
  motion: [{ verb: "slide", part: "tongue", by: [-6, 0], hold: 520, material: "switch" }],
  pen: { 2: [15.2, 6.4] },
};
