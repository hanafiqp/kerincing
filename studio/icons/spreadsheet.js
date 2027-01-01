import { solid, gloss } from "./kit.js";
const C = {base: "#37B24D",shade: "#2B8A3E",light: "#EBFBEE",cell: "#FFD65C"};
const PAGE = "M14 5 H29 L37 13 V40 A3 3 0 0 1 34 43 H14 A3 3 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const EAR = "M29 5 V10.5 A2.5 2.5 0 0 0 31.5 13 H37 Z";
export default {
  name: "spreadsheet", label: "Spreadsheet", group: "Files & documents", story: "Cells fill in one by one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
  <rect x="14.5" y="17" width="19" height="21" rx="2" fill="${C.light}"/>
  <rect data-part="c1" x="22.5" y="32.5" width="9.5" height="4" rx="1.5" fill="${C.base}" opacity="0"/>
  <rect data-part="c2" x="22.5" y="25.5" width="7.5" height="4" rx="1.5" fill="${C.base}" opacity="0"/>
  <rect data-part="c3" x="22.5" y="18.5" width="5" height="4" rx="1.5" fill="${C.base}" opacity="0"/>
  <path d="M21 17 V38 M14.5 24 H33.5 M14.5 31 H33.5" fill="none" stroke="${C.shade}" stroke-opacity=".45" stroke-width="1.6"/>
</svg>`,
  glyph: `
  <path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
  <rect class="ko" x="14.5" y="17" width="19" height="21" rx="2"/>
  <path d="M20 17 h2 v21 h-2 Z"/><path d="M14.5 23 H33.5 v2 H14.5 Z"/><path d="M14.5 30 H33.5 v2 H14.5 Z"/>
  <rect data-part="c1" x="23" y="33" width="9" height="3.5" rx="1.5" opacity="0"/>
  <rect data-part="c2" x="23" y="26" width="7" height="3.5" rx="1.5" opacity="0"/>
  <rect data-part="c3" x="23" y="19" width="4.5" height="3.5" rx="1.5" opacity="0"/>`,
  line: `
  <path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/>
  <rect class="s lt" x="14.5" y="17" width="19" height="21" rx="2"/>
  <rect data-part="c1" class="lit" x="23.5" y="33.5" width="8" height="2" rx="1" opacity="0"/>
  <rect data-part="c2" class="lit" x="23.5" y="26.5" width="6" height="2" rx="1" opacity="0"/>
  <rect data-part="c3" class="lit" x="23.5" y="19.5" width="3.5" height="2" rx="1" opacity="0"/>
  <path d="M21 17 V38 M14.5 24 H33.5 M14.5 31 H33.5"/>`,
  parts: { c1: null, c2: null, c3: null },
  motion: [{ verb: "light", sequence: ["c1", "c2", "c3"], fill: true, hold: 500, tone: "none", sfx: "typing" }],
  pen: { 0: [31.4, 7.4] },
};
