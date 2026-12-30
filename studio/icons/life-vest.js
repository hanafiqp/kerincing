import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98A00", light: "#FFF0C7", strap: "#3A4A7A", tab: "#FF5A4F", tabShade: "#D13A30" };
// Aircraft life vest worn over the head: a bib with a neck hole, a waist strap and a red pull tab.
const VEST = "M13 6 H18.5 C18.5 12 20.8 15.5 24 15.5 C27.2 15.5 29.5 12 29.5 6 H35 C38.5 6 41 8.5 41 12 V34 C41 37.5 38.5 40 35 40 H27 L24 37 L21 40 H13 C9.5 40 7 37.5 7 34 V12 C7 8.5 9.5 6 13 6 Z";
const STRAP = "M7 27 H41 V32 H7 Z";
const TAB = "M31 37 H36 A1.5 1.5 0 0 1 37.5 38.5 V43 A1.5 1.5 0 0 1 36 44.5 H31 A1.5 1.5 0 0 1 29.5 43 V38.5 A1.5 1.5 0 0 1 31 37 Z";
export default {
  name: "life-vest", label: "Life vest", group: "Airport", story: "Tab is pulled, vest puffs up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="vest">
    ${solid(VEST, C, 1.6)}
    <rect class="dt" x="23.2" y="16" width="1.6" height="11" fill="${C.shade}" opacity=".6"/>
    ${gloss(10, 10, 6)}${gloss(32, 10, 6)}
    <rect x="7" y="27" width="34" height="5" fill="${C.strap}"/>
    <rect x="21" y="26" width="6" height="7" rx="1.5" fill="${C.light}"/>
    <g data-part="tab"><rect x="33" y="31" width="1.6" height="7" fill="${C.tabShade}"/>${solid(TAB, { base: C.tab, shade: C.tabShade }, 0)}</g></g>
</svg>`,
  glyph: `
  <g data-part="vest">
    <path d="${VEST}"/>
    <rect class="ko" x="7" y="27.5" width="34" height="4"/><rect x="21" y="26" width="6" height="7" rx="1.5"/>
    <g data-part="tab"><path class="gap" d="${TAB}"/><path d="${TAB}"/></g></g>`,
  line: `
  <g data-part="vest">
    <path class="s" d="${VEST}"/>
    <path class="s" d="${STRAP}"/><rect class="s lt" x="21" y="26" width="6" height="7" rx="1.5"/>
    <g data-part="tab"><path d="M33.5 32 V37"/><path class="s" d="${TAB}"/></g></g>`,
  parts: { vest: null, tab: "vest" },
  motion: [
    { verb: "slide", part: "tab", by: [0, 2.5], hold: 200, material: "switch" },
    { verb: "pop", sfx: "steam", part: "vest", scale: 1.1, delay: 180 },
  ],
  pen: { 0: [46.4, 7.4], 1: "M8.3 29.5 L39.7 29.5" },
};
