import { solid, gloss } from "./kit.js";
const C = { base: "#16A34A", shade: "#0F7A36", light: "#D3F5DF", screen: "#0B3D1E", accent: "#FF9F1C", accentShade: "#D97C06" };
const BODY = "M14 4 H34 A4 4 0 0 1 38 8 V40 A4 4 0 0 1 34 44 H14 A4 4 0 0 1 10 40 V8 A4 4 0 0 1 14 4 Z";
const SCREEN = `x="13.5" y="8" width="21" height="9.5" rx="2"`;
const EQ = `x="29.7" y="31.5" width="4.4" height="9" rx="1.2"`;
// Key grid (decoration), leaving room for the tall "=" key at the bottom right.
const keyAt = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (!(c === 3 && r >= 2)) keyAt.push([13.5 + c * 5.4, 21.5 + r * 5]);
const keys = (attrs) => keyAt.map(([x, y]) => `<rect class="${attrs}" x="${x}" y="${y}" width="4.4" height="4" rx="1"${attrs === "dt" ? ` fill="${C.light}"` : ""}/>`).join("");
export default {
  name: "calculator", label: "Calculator", group: "Office & tech", story: "Equals pressed, display lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect ${SCREEN} fill="${C.screen}"/>
  <g data-part="screenGlow" opacity="0"><rect ${SCREEN} fill="${C.light}"/>
    <rect class="dt" x="22" y="11" width="10" height="3.5" rx="1" fill="${C.shade}"/></g>
  ${keys("dt")}
  <rect class="sh" x="29.7" y="32.5" width="4.4" height="9" rx="1.2" fill="${C.accentShade}"/>
  <rect data-part="eq" ${EQ} fill="${C.accent}"/>
  ${gloss(12, 5.6, 8)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${SCREEN}/>
  <g data-part="screenGlow" opacity="0"><rect x="21.5" y="10.5" width="10.5" height="4.5" rx="1.2"/></g>
  ${keys("ko dt")}
  <rect data-part="eq" class="ko" ${EQ}/>`,
  line: `
  <path class="s" d="${BODY}"/><rect ${SCREEN}/>
  <g data-part="screenGlow" opacity="0"><path d="M23 12.8 H31"/></g>
  ${keys("dot dt")}
  <rect data-part="eq" class="dot" ${EQ}/>`,
  parts: { screenGlow: null, eq: null },
  motion: [{ verb: "press", part: "eq", depth: 1, glow: "screenGlow" }],
};
