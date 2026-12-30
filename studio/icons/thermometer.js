import { solid } from "./kit.js";
const C = { base: "#F0464E", shade: "#C2262F", light: "#FFE4E1", glass: "#FFF1EF", glassShade: "#F2B9B3" };
// Glass tube with a round bulb at the foot, as one outline.
const CASE = "M17.5 28.78 V10.5 A6.5 6.5 0 0 1 30.5 10.5 V28.78 A9 9 0 1 1 17.5 28.78 Z";
const BULB = "M18.5 35 A5.5 5.5 0 1 0 29.5 35 A5.5 5.5 0 1 0 18.5 35 Z";
// The mercury column rises out of the bulb; its foot is hidden under the bulb.
const MERCURY = "M21.5 16.5 A2.5 2.5 0 0 1 26.5 16.5 V33 H21.5 Z";
const TICKS = "M33 12 H36 M33 17 H35 M33 22 H36";
export default {
  name: "thermometer", label: "Thermometer", group: "Weather & nature", story: "Mercury climbs up: it is hot", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="thermo">${solid(CASE, { base: C.glass, shade: C.glassShade }, 1.5)}
    <path data-part="mercury" d="${MERCURY}" fill="${C.base}"/>
    <path d="${BULB}" fill="${C.base}"/>
    <path class="hl" d="M20.2 10.5 V24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="${TICKS}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="thermo"><path d="${CASE}"/><path class="ko" d="M20.5 11.5 A3.5 3.5 0 0 1 27.5 11.5 V30 H20.5 Z"/>
    <path data-part="mercury" d="M22 16.5 A2 2 0 0 1 26 16.5 V33 H22 Z"/>
    <path class="dt" d="M33 11.2 H36 V12.8 H33 Z M33 16.2 H35 V17.8 H33 Z M33 21.2 H36 V22.8 H33 Z"/></g>`,
  line: `
  <g data-part="thermo"><path class="s lt" d="${CASE}"/>
    <path data-part="mercury" class="s" d="${MERCURY}"/>
    <path class="s" d="${BULB}"/><path class="dt" d="${TICKS}"/></g>`,
  parts: { thermo: null, mercury: "thermo" },
  motion: [{ verb: "pour", part: "thermo", pivot: [24, 44], angle: 0, hold: 700, fill: "mercury" }],
  pen: { 0: [40.4, 6.9], 1: "M24 15.3 L24 31.7" },
};
