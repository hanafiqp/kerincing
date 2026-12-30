import { solid, gloss } from "./kit.js";
const C = { base: "#10B981", shade: "#0B9065", light: "#D8F8EC", accent: "#FFC940" };
// Pager: a wide rounded body with a belt clip behind its top, an LCD screen and two round buttons.
const BODY = "M10 15 H38 A5 5 0 0 1 43 20 V32 A5 5 0 0 1 38 37 H10 A5 5 0 0 1 5 32 V20 A5 5 0 0 1 10 15 Z";
const CLIP = `x="14" y="10" width="20" height="8" rx="2.5"`;
const SCREEN = `x="9" y="19" width="23" height="11" rx="2.5"`;
const BTN = [[37.5, 21.8], [37.5, 28.2]];
export default {
  name: "pager", label: "Pager", group: "Communication", story: "Pager buzzes: beep, a message lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pager">
    <rect ${CLIP} fill="${C.shade}"/>
    ${solid(BODY, C)}
    <rect ${SCREEN} fill="${C.light}"/>
    <g data-part="glow" opacity="0"><rect ${SCREEN} fill="#fff"/>
      <rect x="12" y="22" width="12" height="2.2" rx="1.1" fill="${C.base}"/><rect class="dt" x="12" y="25.6" width="16" height="2" rx="1" fill="${C.light}"/></g>
    ${BTN.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${C.light}"/>`).join("")}
    ${gloss(10, 16.8, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="pager"><rect ${CLIP}/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <rect class="ko" ${SCREEN}/>
    <g data-part="glow" opacity="0"><rect x="12" y="22" width="12" height="2.4" rx="1.2"/><rect class="dt" x="12" y="25.8" width="16" height="2" rx="1"/></g>
    ${BTN.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="2.3"/>`).join("")}</g>`,
  line: `
  <g data-part="pager"><rect class="s" ${CLIP}/>
    <path class="s" d="${BODY}"/>
    <rect class="s lt" ${SCREEN}/>
    <g data-part="glow" opacity="0"><rect class="lit" ${SCREEN}/><path d="M13 24.5 H24"/></g>
    ${BTN.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`,
  parts: { pager: null, glow: "pager" },
  motion: [
    { verb: "ring", sfx: "beep", part: "pager", pivot: [24, 26], style: "rattle", amp: 4, tone: "none" },
    { verb: "light", sfx: "none", glow: "glow", hold: 800, tone: "none", delay: 120 },
  ],
  pen: { 1: [37.4, 7.4] },
};
