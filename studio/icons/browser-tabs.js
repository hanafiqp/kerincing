import { solid } from "./kit.js";
const C = { base: "#FF6FA5", shade: "#C15787", light: "#FFF3F8", back: "#FFC4DB" };
// Browser window with its tab strip: the open tab is one piece with the page, a second tab waits beside it.
const FRAME = "M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z";
const PAGE = "M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z";
// Open below, so no line parts the tab from its page.
const TAB = "M8.5 18.2 V14.5 A2.5 2.5 0 0 1 11 12 H20 A2.5 2.5 0 0 1 22.5 14.5 V18.2";
const BACK = "M26.5 17 V14.5 A2.5 2.5 0 0 1 29 12 H36 A2.5 2.5 0 0 1 38.5 14.5 V17 Z";
export default {
  name: "browser-tabs", label: "Browser tabs", group: "Browser & web", story: "Open tab slides over, then back", color: C.base,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.8)}
  <path d="${BACK}" fill="${C.back}"/><path d="${PAGE}" fill="${C.light}"/>
  <path data-part="tab" d="${TAB} Z" fill="${C.light}"/>
  <rect x="10" y="23" width="14" height="3.4" rx="1.7" fill="${C.base}"/><rect class="dt" x="10" y="30" width="24" height="3" rx="1.5" fill="${C.back}"/>
</svg>`,
  glyph: `
  <path d="${FRAME}"/><rect class="ko" x="27.5" y="12.2" width="11" height="2.8" rx="1.4"/>
  <rect class="ko" x="4" y="16.2" width="40" height="2.2"/>
  <g data-part="tab"><path class="ko" d="M8 18.4 V13.8 A3.2 3.2 0 0 1 11.2 10.6 H20.2 A3.2 3.2 0 0 1 23.4 13.8 V18.4 Z"/><path d="M10.2 18.8 V14 A1.2 1.2 0 0 1 11.4 12.8 H20 A1.2 1.2 0 0 1 21.2 14 V18.8 Z"/></g>
  <rect class="ko" x="10" y="23" width="13" height="3.2" rx="1.6"/><rect class="ko dt" x="10" y="30" width="23" height="3.2" rx="1.6"/>`,
  line: `
  <path class="s" d="${FRAME}"/><path class="s lt" d="${PAGE}"/>
  <path d="M29.5 12.6 H37"/>
  <path data-part="tab" class="s lt" d="${TAB}"/>
  <path d="M11 24.5 H22"/><path class="dt" d="M11 31.5 H32"/>`,
  parts: { tab: null },
  motion: [{ verb: "slide", part: "tab", by: [17, 0], hold: 380, material: "switch", sfx: "step" }],
  pen: { 0: [20.6, 7.4] },
};
