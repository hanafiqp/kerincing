import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A59", shade: "#D9573A", light: "#FFD9CC", metal: "#CBD3DD", metalShade: "#8E99A7", led: "#FFE45C" };
const BODY = "M15.5 19 A1 1 0 0 1 16.5 18 H31.5 A1 1 0 0 1 32.5 19 V38 A5 5 0 0 1 27.5 43 H20.5 A5 5 0 0 1 15.5 38 Z";
const CAP = "M20 5 H28 A3.5 3.5 0 0 1 31.5 8.5 V19 A1 1 0 0 1 30.5 20 H17.5 A1 1 0 0 1 16.5 19 V8.5 A3.5 3.5 0 0 1 20 5 Z";
const PLUG = `x="18.5" y="8" width="11" height="13" rx="1.5"`;
// Drawn upright, then tilted; the cap slides off along the stick.
const TILT = `transform="rotate(35 24 24)"`;
export default {
  name: "usb-drive", label: "USB drive", group: "Office & tech", story: "Cap pulls off, light blinks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g ${TILT}>
    <rect ${PLUG} fill="${C.metal}"/>
    <rect class="dt" x="20.5" y="13" width="2.5" height="2.5" fill="${C.metalShade}"/><rect class="dt" x="25" y="13" width="2.5" height="2.5" fill="${C.metalShade}"/>
    ${solid(BODY, C, 1.6)}
    <circle cx="24" cy="27" r="2.6" fill="${C.light}"/>
    <circle data-part="led" cx="24" cy="27" r="2.6" fill="${C.led}" opacity="0"/>
    <circle class="dt" cx="24" cy="38" r="1.8" fill="${C.shade}"/>
    <g data-part="cap">${solid(CAP, { base: C.shade, shade: "#B0432A" }, 1.4)}${gloss(19.5, 8, 4)}</g>
  </g>
</svg>`,
  glyph: `
  <g ${TILT}>
    <rect ${PLUG}/><rect class="ko dt" x="20.5" y="13" width="2.6" height="2.6"/><rect class="ko dt" x="24.9" y="13" width="2.6" height="2.6"/>
    <rect class="gap" x="15.5" y="18" width="17" height="1"/><path d="${BODY}"/>
    <circle class="ko" cx="24" cy="27" r="2.6"/><circle data-part="led" cx="24" cy="27" r="1.3" opacity="0"/>
    <circle class="ko dt" cx="24" cy="38" r="1.8"/>
    <g data-part="cap"><path class="gap" d="${CAP}"/><path d="${CAP}"/></g>
  </g>`,
  line: `
  <g ${TILT}>
    <rect class="s lt" ${PLUG}/>
    <path class="s" d="${BODY}"/>
    <circle class="s lt" cx="24" cy="27" r="2.6"/><circle data-part="led" class="lit" cx="24" cy="27" r="2.6" opacity="0"/>
    <circle class="dot dt" cx="24" cy="38" r="1.2"/>
    <g data-part="cap"><path class="s" d="${CAP}"/></g>
  </g>`,
  parts: { led: null, cap: null },
  motion: [
    { verb: "slide", part: "cap", by: [0, -6], hold: 800, material: "switch" },
    { verb: "light", glow: "led", blink: 2, delay: 300, hold: 200, tone: "none" },
  ],
  pen: { 1: [26, 6.2], 5: [2, 6.2] },
};
