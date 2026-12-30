import { solid, gloss } from "./kit.js";
const C = { base: "#5B8DEF", shade: "#3A68C9", light: "#E0EAFF", tower: "#7FA6F5", plane: "#FFFFFF", planeShade: "#C7D3EA" };
// Low terminal with a curved roof and a glass front; the control tower stands behind it.
// A plane over the terminal climbs toward the tower and glides back. The cab window uses class lit
// in the line layer (a lit window with no ink outline) to keep the small tower light.
const SHAFT = `x="30.5" y="12" width="6" height="18" rx="1"`;
const CAB = "M28 5.5 H39 A1.6 1.6 0 0 1 40.5 7.6 L38.6 13.5 H28.4 L26.5 7.6 A1.6 1.6 0 0 1 28 5.5 Z";
const CABWIN = `x="29.5" y="7.6" width="8" height="3.4" rx="1.2"`;
const HALL = "M4 44 V31.5 Q4 29.4 6 29 Q24 22.5 42 29 Q44 29.4 44 31.5 V44 Z";
const GLASS = `x="8.5" y="31.5" width="31" height="9.5" rx="2"`;
// Side-view plane pointing right, nose a little up.
const PLANE = "M5.5 18.5 L4.6 14 A.9 .9 0 0 1 6.1 13.4 L9.5 17 H17.5 A1.7 1.7 0 0 1 17.5 20.4 H13.2 L10 24 A.9 .9 0 0 1 8.5 23.4 L9.8 20.4 H6.4 A1 1 0 0 1 5.5 18.5 Z";
export default {
  name: "airport-terminal", label: "Airport terminal", group: "Buildings", story: "A plane takes off over the terminal", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${SHAFT} fill="${C.shade}"/>
  ${solid(CAB, { base: C.tower, shade: C.shade }, 1.2)}
  <rect ${CABWIN} fill="${C.light}"/>
  ${solid(HALL, C, 1.4)}
  <rect ${GLASS} fill="${C.light}"/>
  <path class="dt" d="M16.25 31.5 V41 M24 31.5 V41 M31.75 31.5 V41" stroke="${C.base}" stroke-width="1.4" opacity=".55"/>
  <g data-part="plane"><path d="${PLANE}" transform="rotate(-14 11 19)" fill="${C.plane}" stroke="${C.planeShade}" stroke-width=".8" stroke-linejoin="round"/></g>
  ${gloss(10, 28.4, 6)}
</svg>`,
  glyph: `
  <rect ${SHAFT}/><path d="${CAB}"/><rect class="ko" ${CABWIN}/>
  <path class="gap" d="${HALL}"/><path d="${HALL}"/><rect class="ko" ${GLASS}/>
  <g data-part="plane"><path d="${PLANE}" transform="rotate(-14 11 19)"/></g>`,
  line: `
  <rect class="s" ${SHAFT}/><path class="s" d="${CAB}"/><rect class="lit" ${CABWIN}/>
  <path class="s" d="${HALL}"/><rect class="s lt" ${GLASS}/>
  <g data-part="plane"><path class="s lt" d="${PLANE}" transform="rotate(-14 11 19)"/></g>`,
  parts: { plane: null },
  motion: [
    { verb: "slide", part: "plane", by: [9, -7], hold: 520, material: "whoosh", sfx: "jet" },
  ],
  pen: { 0: "M33.5 13.3 L33.5 28.7", 3: [57.8, 7.4], 4: [17.6, 6.2] },
};
