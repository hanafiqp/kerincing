import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6D3FD6", light: "#EDE5FF", off: "#3B2A7A", led: "#7CF2B0" };
const FRAME = "M8 6 H40 A4 4 0 0 1 44 10 V31 A4 4 0 0 1 40 35 H8 A4 4 0 0 1 4 31 V10 A4 4 0 0 1 8 6 Z";
const BASE = "M15.25 38.5 H32.75 A2.25 2.25 0 0 1 32.75 43 H15.25 A2.25 2.25 0 0 1 15.25 38.5 Z";
const NECK = `x="20.5" y="33" width="7" height="7" rx="2"`;
const SCREEN = `x="7.5" y="9.5" width="33" height="17" rx="3"`;
const BTN = `x="33.5" y="29.6" width="5" height="2.4" rx="1.2"`;
export default {
  name: "monitor", label: "Monitor", group: "Office & tech", story: "Power pressed, screen flickers on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${NECK} fill="${C.shade}"/>
  ${solid(BASE, C, 1.4)}
  ${solid(FRAME, C)}
  <rect ${SCREEN} fill="${C.off}"/>
  <g data-part="screenOn" opacity="0">
    <rect ${SCREEN} fill="${C.light}"/>
    <rect class="dt" x="11" y="13" width="13" height="2.4" rx="1.2" fill="${C.base}"/>
    <rect class="dt" x="11" y="18" width="20" height="2.4" rx="1.2" fill="${C.base}" opacity=".5"/></g>
  ${gloss(10, 11, 10)}
  <g data-part="power"><rect ${BTN} fill="${C.light}"/>
    <rect data-part="led" ${BTN} fill="${C.led}" opacity="0"/></g>
</svg>`,
  glyph: `
  <rect ${NECK}/><path d="${BASE}"/><path d="${FRAME}"/>
  <rect class="ko" ${SCREEN}/>
  <g data-part="screenOn" opacity="0"><rect x="11" y="13" width="13" height="3" rx="1.5"/><rect x="11" y="19" width="20" height="3" rx="1.5"/></g>
  <g data-part="power"><rect class="ko" ${BTN}/><rect data-part="led" x="34.5" y="30.2" width="3" height="1.2" rx=".6" opacity="0"/></g>`,
  line: `
  <rect class="s" ${NECK}/><path class="s" d="${BASE}"/><path class="s" d="${FRAME}"/>
  <rect class="s lt" ${SCREEN}/>
  <g data-part="screenOn" opacity="0"><path d="M12 14 H22 M12 20 H29"/></g>
  <g data-part="power"><path d="M34.5 30.8 H37.5"/><rect data-part="led" class="lit" ${BTN} opacity="0"/></g>`,
  parts: { screenOn: null, power: null, led: "power" },
  motion: [{ verb: "light", sfx: "boot", press: "power", glow: ["screenOn", "led"], flicker: true, hold: 800, tone: "ping" }],
  pen: { 1: "M33.7 40.75 L14.3 40.75", 2: [39.8, 7.4], 3: [18.2, 6.7] },
};
