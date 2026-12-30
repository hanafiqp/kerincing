import { solid, gloss } from "./kit.js";
const C = { base: "#4C9BF5", shade: "#2F74C9", light: "#D8E9FF" };
// Table fork and knife standing side by side; they tip toward each other and clink.
const FORK = "M11 7 A2 2 0 0 1 13 5 H21 A2 2 0 0 1 23 7 V14 C23 17.5 21.5 19.2 20 20.2 V40.5 A3 3 0 0 1 14 40.5 V20.2 C12.5 19.2 11 17.5 11 14 Z";
const KNIFE = "M29.5 5 C33.8 5 36.5 10.5 36.5 18 V23.5 A2 2 0 0 1 35 25.4 V40.5 A3 3 0 0 1 29 40.5 V25.4 A2 2 0 0 1 27.5 23.5 V7 A2 2 0 0 1 29.5 5 Z";
export default {
  name: "cutlery", label: "Cutlery", group: "Restaurant & bar", story: "Fork and knife tip in and clink", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="fork">${solid(FORK, C, 1.4)}
    <rect class="dt" x="14.2" y="5" width="1.6" height="8" rx=".8" fill="${C.shade}"/><rect class="dt" x="18.2" y="5" width="1.6" height="8" rx=".8" fill="${C.shade}"/>
    <rect class="hl" x="15.6" y="23" width="1.6" height="14" rx=".8" fill="#fff" opacity=".35"/></g>
  <g data-part="knife">${solid(KNIFE, C, 1.4)}
    <rect class="dt" x="30.5" y="8" width="1.6" height="13" rx=".8" fill="${C.light}" opacity=".7"/>
    <rect class="dt" x="27.5" y="23.4" width="9" height="2" rx="1" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="fork"><path d="${FORK}"/><rect class="ko dt" x="14.2" y="4" width="1.8" height="9" rx=".9"/><rect class="ko dt" x="18" y="4" width="1.8" height="9" rx=".9"/></g>
  <g data-part="knife"><path d="${KNIFE}"/><rect class="ko dt" x="29" y="23.6" width="5" height="1.6" rx=".8"/></g>`,
  line: `
  <g data-part="fork"><path class="s" d="${FORK}"/><path d="M15 5.5 V12 M19 5.5 V12"/></g>
  <g data-part="knife"><path class="s" d="${KNIFE}"/><path class="dt" d="M29 25.4 H35"/></g>`,
  parts: { fork: null, knife: null },
  motion: [
    { verb: "ring", part: "fork", pivot: [17, 43], amp: 4, cycles: 2, tone: "bell", pitch: 2794 },
    { verb: "ring", part: "knife", pivot: [32, 43], amp: -4, cycles: 2, tone: "none" },
  ],
  pen: { 0: [15.8, 6.6], 2: [8, 6.3] },
};
