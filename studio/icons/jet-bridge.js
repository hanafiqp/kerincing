import { solid, gloss } from "./kit.js";
const C = { base: "#8BC34A", shade: "#659A2B", light: "#EAF7DA", glass: "#DDF2FF", plane: "#E9EDF5", planeShade: "#C3CAD8", tyre: "#3A3F4B" };
// Side view: terminal on the left, the boarding tunnel, and the plane's side on the right.
// The tunnel's end cab (on its wheeled leg) rolls out to meet the plane door.
const TERMINAL = "M4 8 H11.5 A2.5 2.5 0 0 1 14 10.5 V44 H4 Z";
const TUNNEL = "M13 15.5 H29 V28.5 H13 Z";
const CAB = "M27.5 13 H33 A2 2 0 0 1 35 15 V29 A2 2 0 0 1 33 31 H27.5 A2.5 2.5 0 0 1 25 28.5 V15.5 A2.5 2.5 0 0 1 27.5 13 Z";
const LEG = "M27 31 H33 V38.5 H27 Z";
const WHEELS = "M25.5 38 H34.5 A2.5 2.5 0 0 1 34.5 43 H25.5 A2.5 2.5 0 0 1 25.5 38 Z";
const PLANE = "M44 7 V41 H40.5 A3 3 0 0 1 37.5 38 V14 C37.5 10 40.5 7 44 7 Z";
const DOOR = "M39.5 16 H44 V30 H39.5 Z";
export default {
  name: "jet-bridge", label: "Jet bridge", group: "Airport", story: "Bridge rolls out to the plane door", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PLANE, { base: C.plane, shade: C.planeShade }, 0)}
  <path d="${DOOR}" fill="${C.planeShade}"/>
  ${solid(TERMINAL, { base: C.shade, shade: C.shade }, 0)}<rect class="dt" x="7" y="12" width="4" height="4" rx="1" fill="${C.glass}"/>
  ${solid(TUNNEL, C, 1.4)}
  <rect class="dt" x="16" y="19" width="3.4" height="3.4" rx="1" fill="${C.glass}"/><rect class="dt" x="21.5" y="19" width="3.4" height="3.4" rx="1" fill="${C.glass}"/>
  <g data-part="cab">
    <path d="${LEG}" fill="${C.shade}"/><path d="${WHEELS}" fill="${C.tyre}"/>
    ${solid(CAB, C, 1.4)}
    <rect x="27.5" y="16.5" width="5" height="6" rx="1.5" fill="${C.glass}"/></g>
</svg>`,
  glyph: `
  <path d="${PLANE}"/><path class="ko" d="${DOOR}"/>
  <path d="${TERMINAL}"/>
  <path class="gap" d="${TUNNEL}"/><path d="${TUNNEL}"/>
  <g data-part="cab"><path d="${LEG}"/><path class="gap" d="${WHEELS}"/><path d="${WHEELS}"/>
    <path class="gap" d="${CAB}"/><path d="${CAB}"/><rect class="ko" x="27.5" y="16.5" width="5" height="6" rx="1.5"/></g>`,
  line: `
  <path class="s" d="${PLANE}"/><path d="M41 17.5 V28.5"/>
  <path class="s" d="${TERMINAL}"/>
  <path class="s" d="${TUNNEL}"/>
  <g data-part="cab"><path class="s" d="${LEG}"/><path class="s" d="${WHEELS}"/>
    <path class="s" d="${CAB}"/></g>`,
  parts: { cab: null },
  motion: [{ verb: "slide", part: "cab", by: [2.5, 0], hold: 520, material: "drawer" }],
  pen: { 0: "M40.75 39.7 L40.77 14.6 Q40.77 13.48 41.16 12.43 Q41.55 11.39 42.45 10.73 L44.19 9.46", 2: [36.2, 6.5], 5: "M35.7 40.5 L24.3 40.5", 6: [10.4, 6.2] },
};
