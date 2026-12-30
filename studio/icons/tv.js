import { solid, gloss } from "./kit.js";
const C = { base: "#F2B632", shade: "#C98D12", light: "#FFE9AE", off: "#2B3245", glow: "#7CC8FF", hill: "#5BD18A", sun: "#FFD54A" };
const BODY = "M7 6 H41 A3 3 0 0 1 44 9 V36 A3 3 0 0 1 41 39 H7 A3 3 0 0 1 4 36 V9 A3 3 0 0 1 7 6 Z";
const STAND = "M21 38 H27 V41 H33 A1.5 1.5 0 0 1 33 44 H15 A1.5 1.5 0 0 1 15 41 H21 Z";
export default {
  name: "tv", label: "TV", group: "Room", story: "Power button pressed, screen lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${STAND}" fill="${C.shade}"/>
  ${solid(BODY, C, 1.2)}
  <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="${C.off}"/>
  <g data-part="screenOn" opacity="0">
    <rect x="7" y="9" width="34" height="20.5" rx="2.5" fill="${C.glow}"/>
    <path class="dt" d="M7 29.5 V25 C13 20 18 20 23.5 24.5 C29 21 35 20.5 41 24 V29.5 Z" fill="${C.hill}"/>
    <circle class="dt" cx="33" cy="14.5" r="2.6" fill="${C.sun}"/></g>
  ${gloss(10, 11.5, 9)}
  <rect class="dt" x="9" y="33.5" width="9" height="1.6" rx=".8" fill="${C.light}" opacity=".35"/>
  <rect class="dt" x="30" y="33.5" width="9" height="1.6" rx=".8" fill="${C.light}" opacity=".35"/>
  <circle data-part="power" cx="24" cy="34.3" r="1.7" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${STAND}"/><path d="${BODY}"/><rect class="ko" x="7" y="9" width="34" height="20.5" rx="2.5"/>
  <g data-part="screenOn" opacity="0"><path d="M10 27 C14 22.5 18 22.5 22 25.5 C27 22.5 33 22 38 25.5 V27 Z"/><circle cx="33" cy="14.5" r="2.6"/></g>
  <circle data-part="power" class="ko" cx="24" cy="34.3" r="1.7"/>`,
  line: `
  <path class="s" d="${STAND}"/><path class="s" d="${BODY}"/>
  <rect class="s lt" x="8.5" y="10.5" width="31" height="17.5" rx="3"/>
  <g data-part="screenOn" opacity="0"><path d="M12 25 C15 22 18 22 21 24 C25 21.5 30 21.5 35 24.5"/><circle class="dot" cx="32" cy="15.5" r="2"/></g>
  <circle data-part="power" class="dot" cx="24" cy="34" r="1.7"/>`,
  parts: { screenOn: null, power: null },
  motion: [{ verb: "light", sfx: "boot", glow: "screenOn", press: "power", hold: 900, tone: "hum" }],
  pen: { 1: [40.4, 7.4] },
};
