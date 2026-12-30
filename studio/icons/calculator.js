import { solid, gloss } from "./kit.js";
const C = { base: "#22C55E", shade: "#16994A", light: "#D6F7E2", screen: "#0F4D29", accent: "#FF9F1C", accentShade: "#D97C06" };
const BODY = "M15 4 H33 A5 5 0 0 1 38 9 V39 A5 5 0 0 1 33 44 H15 A5 5 0 0 1 10 39 V9 A5 5 0 0 1 15 4 Z";
const SCREEN = `x="13.5" y="8" width="21" height="9.5" rx="3"`;
const EQ = `x="29.5" y="31.5" width="5" height="9" rx="2.5"`;
// Key grid (decoration), leaving room for the tall "=" key at the bottom right.
const keyAt = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!(c === 3 && r >= 2)) keyAt.push([13.5 + c * 5.4, 21.5 + r * 5]);
const keys = (cls) => keyAt.map(([x, y]) => `<rect class="${cls}" x="${x}" y="${y}" width="4.4" height="4" rx="1.4"${cls === "dt" ? ` fill="${C.light}"` : ""}/>`).join("");
export default {
  name: "calculator", label: "Calculator", group: "Office & tech", story: "Equals pressed, display lights up", color: C.base,
  body: "plastic", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect ${SCREEN} fill="${C.screen}"/>
  <g data-part="screenGlow" opacity="0"><rect ${SCREEN} fill="${C.light}"/>
    <rect class="dt" x="22" y="11" width="10" height="3.5" rx="1" fill="${C.shade}"/></g>
  ${keys("dt")}
  <rect class="sh" x="29.5" y="32.5" width="5" height="9" rx="2.5" fill="${C.accentShade}"/>
  <rect data-part="eq" ${EQ} fill="${C.accent}"/>
  ${gloss(13, 5.6, 8)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/>
  <g data-part="screenGlow" opacity="0"><rect x="21.5" y="10.5" width="10.5" height="4.5" rx="1.5"/></g>
  ${keys("ko dt")}
  <rect data-part="eq" class="ko" ${EQ}/>`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${SCREEN}/>
  <g data-part="screenGlow" opacity="0"><path d="M23 12.8 H31"/></g>
  <path class="dt" d="M15 23.5 H25.5 M15 29.5 H25.5 M15 35.5 H25.5"/>
  <rect data-part="eq" class="s lt" ${EQ}/>`,
  parts: { screenGlow: null, eq: null },
  motion: [{ verb: "press", sfx: "beep", part: "eq", depth: 1, glow: "screenGlow" }],
  pen: { 0: [27.2, 7.4] },
};
