import { solid, gloss } from "./kit.js";
const C = { base: "#E8483F", shade: "#B5302A", light: "#FBD3CF", ring: "#5B6170" };
const P = { base: "#FFFDF9", shade: "#E3DBD0" };
const BOARD = "M10.5 8 H37.5 A3.5 3.5 0 0 1 41 11.5 V39.5 A3.5 3.5 0 0 1 37.5 43 H10.5 A3.5 3.5 0 0 1 7 39.5 V11.5 A3.5 3.5 0 0 1 10.5 8 Z";
const SHEET = `x="10" y="19" width="28" height="21" rx="3"`;
// Day grid: 4 columns x 3 rows; one cell is today's marker.
const grid = [12, 18, 24, 30].flatMap((x) => [22.5, 28.5, 34.5].map((y) => `<rect class="dt" x="${x}" y="${y}" width="5" height="4" rx="1" fill="${C.light}"/>`)).join("");
export default {
  name: "calendar", label: "Calendar", group: "Front desk", story: "Page flips up over the rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}
  <rect class="dt" x="19.5" y="12.5" width="9" height="2.4" rx="1.2" fill="${C.light}"/>${gloss(10, 10.5, 6)}
  <rect ${SHEET} fill="${P.base}"/>${grid}<rect class="dt" x="24" y="28.5" width="5" height="4" rx="1" fill="${C.base}"/>
  <rect x="14" y="4" width="3" height="8" rx="1.5" fill="${C.ring}"/><rect x="31" y="4" width="3" height="8" rx="1.5" fill="${C.ring}"/>
  <g data-part="page"><rect ${SHEET} fill="${P.base}"/>${grid}<rect x="18" y="28.5" width="5" height="4" rx="1" fill="${C.base}"/></g>
  <rect data-part="pageBack" ${SHEET} fill="${P.shade}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${BOARD}"/><rect class="ko dt" x="19.5" y="12.5" width="9" height="2.4" rx="1.2"/>
  <rect class="ko" ${SHEET}/><rect class="dt" x="24" y="28.5" width="5" height="4" rx="1"/>
  <rect class="gap" x="14" y="4" width="3" height="8" rx="1.5"/><rect x="14" y="4" width="3" height="8" rx="1.5"/>
  <rect class="gap" x="31" y="4" width="3" height="8" rx="1.5"/><rect x="31" y="4" width="3" height="8" rx="1.5"/>
  <g data-part="page"><rect class="ko" ${SHEET}/><rect x="18" y="28.5" width="5" height="4.5" rx="1"/>
    <rect class="dt" x="12" y="22.5" width="23" height="2" rx="1"/></g>
  <rect data-part="pageBack" class="ko" ${SHEET} opacity="0"/>`,
  line: `
  <path class="s" d="${BOARD}"/><path class="dt" d="M20.5 13.7 H27.5"/>
  <rect class="s lt" ${SHEET}/><rect class="s dt" x="24" y="28.5" width="5" height="4.5" rx="1.5"/>
  <rect class="s" x="14" y="4" width="3" height="8" rx="1.5"/><rect class="s" x="31" y="4" width="3" height="8" rx="1.5"/>
  <g data-part="page"><rect class="s lt" ${SHEET}/><rect class="s" x="18" y="28.5" width="5" height="4.5" rx="1.5"/><path class="dt" d="M13 23.5 H35"/></g>
  <rect data-part="pageBack" class="s lt" ${SHEET} opacity="0"/>`,
  parts: { page: null, pageBack: null },
  motion: [{ verb: "open", part: "page", hinge: [24, 19], mode: "fold", axis: "y", fold: -0.4, back: "pageBack", hold: 320, material: "paper" }],
  pen: { 0: [32, 7.4], 4: "M15.5 5.3 L15.5 10.7", 5: "M32.5 5.3 L32.5 10.7" },
};
