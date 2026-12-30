import { solid, gloss } from "./kit.js";
const C = { base: "#FFB627", shade: "#D98E00", light: "#FFF1CC", bell: "#C9771A", roof: "#F28B2C" };
// Schoolhouse: a gabled front with a pointed belfry; the bell hangs in the belfry opening.
const TOWER = "M18 27 V11 L24 4.5 L30 11 V27 Z";
const OPENING = "M20.5 19.5 V14 A3.5 3.5 0 0 1 27.5 14 V19.5 Z";
const BELL = "M21.4 18.6 V16.2 A2.6 2.6 0 0 1 26.6 16.2 V18.6 L27.4 19.5 H20.6 Z";
const BODY = "M8 25.5 H17.5 L24 19 L30.5 25.5 H40 A2 2 0 0 1 42 27.5 V44 H6 V27.5 A2 2 0 0 1 8 25.5 Z";
const WINS = [9.5, 31.5];
const win = (x, extra = "") => `<rect x="${x}" y="29.5" width="7" height="7" rx="1.6"${extra}/>`;
const DOOR = "M20 44 V34.5 A4 4 0 0 1 28 34.5 V44 Z";
export default {
  name: "school", label: "School", group: "Buildings", story: "The bell in the belfry rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TOWER, { base: C.roof, shade: C.shade }, 1.2)}
  <path d="${OPENING}" fill="${C.light}"/>
  <g data-part="bell"><path d="${BELL}" fill="${C.bell}" stroke="${C.bell}" stroke-width=".8" stroke-linejoin="round"/></g>
  ${solid(BODY, C, 1.4)}
  ${WINS.map((x) => win(x, ` fill="${C.light}"`)).join("")}
  <path class="dt" d="M13 29.5 V36.5 M35 29.5 V36.5" stroke="${C.base}" stroke-width="1.4"/>
  <path d="${DOOR}" fill="${C.light}"/>
  ${gloss(9, 27.4, 6)}
</svg>`,
  glyph: `
  <path d="${TOWER}"/><path class="ko" d="${OPENING}"/>
  <g data-part="bell"><path d="${BELL}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  ${WINS.map((x) => win(x, ' class="ko"')).join("")}
  <path class="ko" d="${DOOR}"/>`,
  line: `
  <path class="s" d="${TOWER}"/><path class="s lt" d="${OPENING}"/>
  <g data-part="bell"><path class="s" d="${BELL}"/></g>
  <path class="s" d="${BODY}"/>
  ${WINS.map((x) => win(x, ' class="s lt"')).join("")}
  <path class="s lt" d="${DOOR}"/>`,
  parts: { bell: null },
  motion: [{ verb: "ring", part: "bell", pivot: [24, 13.6], style: "swing", amp: 20, cycles: 3, tone: "bell", pitch: 988 }],
  pen: { 3: [42.2, 7.4] },
};
