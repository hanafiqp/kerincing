import { solid, gloss } from "./kit.js";
const C = { base: "#1E3A8A", shade: "#142A66", light: "#DBE4FF", off: "#0B1430", led: "#7CF2B0" };
const FRAME = "M7 6 H41 A3 3 0 0 1 44 9 V32 A3 3 0 0 1 41 35 H7 A3 3 0 0 1 4 32 V9 A3 3 0 0 1 7 6 Z";
const BASE = "M15 38.5 H33 A2 2 0 0 1 35 40.5 V41 A2 2 0 0 1 33 43 H15 A2 2 0 0 1 13 41 V40.5 A2 2 0 0 1 15 38.5 Z";
const SCREEN = `x="7.5" y="9.5" width="33" height="17" rx="1.5"`;
const BTN = `x="33.5" y="29.6" width="5" height="2.4" rx="1.2"`;
export default {
  name: "monitor", label: "Monitor", group: "Office & tech", story: "Power pressed, screen flickers on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="20.5" y="34" width="7" height="5.5" fill="${C.shade}"/>
  ${solid(BASE, C, 1.4)}
  ${solid(FRAME, C)}
  <rect ${SCREEN} fill="${C.off}"/>
  <g data-part="screenOn" opacity="0">
    <rect ${SCREEN} fill="${C.light}"/>
    <rect class="dt" x="11" y="13" width="13" height="2.4" rx="1.2" fill="${C.base}"/>
    <rect class="dt" x="11" y="18" width="20" height="2.4" rx="1.2" fill="${C.base}" opacity=".5"/></g>
  ${gloss(9.5, 11, 10)}
  <g data-part="power"><rect ${BTN} fill="${C.light}"/>
    <rect data-part="led" ${BTN} fill="${C.led}" opacity="0"/></g>
</svg>`,
  glyph: `
  <rect x="20.5" y="34" width="7" height="5.5"/><path d="${BASE}"/><path d="${FRAME}"/>
  <rect class="ko" ${SCREEN}/>
  <g data-part="screenOn" opacity="0"><rect x="11" y="13" width="13" height="3" rx="1.5"/><rect x="11" y="19" width="20" height="3" rx="1.5"/></g>
  <g data-part="power"><rect class="ko" ${BTN}/><rect data-part="led" x="34.5" y="30.2" width="3" height="1.2" rx=".6" opacity="0"/></g>`,
  line: `
  <path d="M22 35 V38.5 M26 35 V38.5"/><path class="s" d="${BASE}"/><path class="s" d="${FRAME}"/>
  <rect ${SCREEN}/>
  <g data-part="screenOn" opacity="0"><path d="M11.5 14 H22 M11.5 20 H29"/></g>
  <g data-part="power"><path d="M34.5 30.8 H37.5"/><rect data-part="led" class="lit" ${BTN} opacity="0"/></g>`,
  parts: { screenOn: null, power: null, led: "power" },
  motion: [{ verb: "light", press: "power", glow: ["screenOn", "led"], flicker: true, hold: 800, tone: "ping" }],
};
