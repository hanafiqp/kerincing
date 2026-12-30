import { solid, gloss } from "./kit.js";
const C = {base: "#FF922B",shade: "#E8590C",light: "#FFF0DB",accent: "#40C057",accentShade: "#2B8A3E"};
const PAGE = "M11 4 H26 L34 12 V37 A3 3 0 0 1 31 40 H11 A3 3 0 0 1 8 37 V7 A3 3 0 0 1 11 4 Z";
const EAR = "M26 4 V9.5 A2.5 2.5 0 0 0 28.5 12 H34 Z";
export default {
  name: "add-file", label: "Add file", group: "Files & documents", story: "New page slides up, plus badge pops", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheet">${solid(PAGE, C, 1.5)}<path d="${EAR}" fill="${C.light}"/>
    <rect x="12" y="12" width="9" height="3" rx="1.5" fill="${C.light}"/>
    <rect class="dt" x="12" y="19" width="14" height="2.2" rx="1.1" fill="${C.light}" opacity=".7"/></g>
  <g data-part="badge">${solid("M25.5 35 A8.5 8.5 0 1 0 42.5 35 A8.5 8.5 0 1 0 25.5 35 Z", { base: C.accent, shade: C.accentShade }, 1.2)}
    <rect x="32.6" y="30.5" width="2.8" height="9" rx="1.4" fill="#fff"/><rect x="29.5" y="33.6" width="9" height="2.8" rx="1.4" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="sheet"><path d="${PAGE}"/><path class="gap" d="${EAR}"/><path d="${EAR}"/>
    <rect class="ko" x="12" y="12" width="9" height="3" rx="1.5"/><rect class="ko dt" x="12" y="19" width="14" height="2.4" rx="1.2"/></g>
  <g data-part="badge"><circle class="gap" cx="34" cy="35" r="8.5"/><circle cx="34" cy="35" r="8.5"/>
    <rect class="ko" x="32.5" y="30.5" width="3" height="9" rx="1.5"/><rect class="ko" x="29.5" y="33.5" width="9" height="3" rx="1.5"/></g>`,
  line: `
  <g data-part="sheet"><path class="s" d="${PAGE}"/><path class="s lt" d="${EAR}"/><path d="M13 13.5 H20"/><path class="dt" d="M13 20 H25"/></g>
  <g data-part="badge"><circle class="s ac" cx="34" cy="35" r="8.5"/><path d="M34 31 V39 M30 35 H38"/></g>`,
  parts: { sheet: null, badge: null },
  motion: [
    { verb: "slide", part: "sheet", by: [0, -3], hold: 260, material: "none", sfx: "rustle" },
    { verb: "pop", part: "badge", scale: 1.35, delay: 220 },
  ],
  pen: { 0: [1.4, 7.4] },
};
