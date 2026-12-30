import { solid, gloss } from "./kit.js";
const C = { base: "#F45B69", shade: "#C93A4A", light: "#FFE0E3", water: "#7FB2FF", ramp: "#D94657" };
// Side view of a car ferry, bow to the right: two decks, a bridge on top, and a bow ramp
// hinged at the waterline that lowers forward to let cars off.
const BODY = "M4 26 H9 V18 A3 3 0 0 1 12 15 H13 V12 A3 3 0 0 1 16 9 H22 A3 3 0 0 1 25 12 V15 H30 A3 3 0 0 1 33 18 V26 H38 V33 A3 3 0 0 1 35 36 H8.5 A3 3 0 0 1 5.6 33.8 L4 28 Z";
const BAND = "M13.5 18.5 H28.5 A1.5 1.5 0 0 1 30 20 V21.5 A1.5 1.5 0 0 1 28.5 23 H13.5 A1.5 1.5 0 0 1 12 21.5 V20 A1.5 1.5 0 0 1 13.5 18.5 Z";
const RAMP = "M36 28.5 A1.5 1.5 0 0 1 37.5 27 H39 A1.5 1.5 0 0 1 40.5 28.5 V36 H36 Z";
const WAVE = "M6 41.5 Q9.5 39.5 13 41.5 T20 41.5 T27 41.5 T34 41.5 T41 41.5";
const WAVE_G = "M6 40.5 Q9.5 38.5 13 40.5 T20 40.5 T27 40.5 T34 40.5 T41 40.5 V42.7 Q37.5 40.7 34 42.7 T27 42.7 T20 42.7 T13 42.7 T6 42.7 Z";
export default {
  name: "ferry", label: "Ferry", group: "Vehicles", story: "Horn toots, bow ramp lowers to the quay", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <path d="${BAND}" fill="${C.light}"/>
  <rect class="dt" x="15.5" y="11.5" width="7" height="2" rx="1" fill="${C.light}"/>
  <rect class="dt" x="5" y="29.5" width="31" height="1.8" fill="#fff" opacity=".75"/>
  ${gloss(11, 16.6, 6)}
  <g data-part="ramp"><path d="${RAMP}" fill="${C.ramp}"/><rect class="dt" x="37.4" y="30" width="1.8" height="4" rx=".9" fill="${C.light}"/></g>
  <path class="dt" d="${WAVE}" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${BAND}"/><rect class="ko dt" x="15.5" y="11.5" width="7" height="2" rx="1"/>
  <g data-part="ramp"><path class="gap" d="${RAMP}"/><path d="${RAMP}"/></g>
  <path class="dt" d="${WAVE_G}"/>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${BAND}"/>
  <g data-part="ramp"><path class="s" d="${RAMP}"/></g>
  <path class="dt" d="${WAVE}"/>`,
  parts: { ramp: null },
  motion: [{ verb: "open", sfx: "ship-horn", part: "ramp", hinge: [38.2, 36], angle: 62, hold: 650, material: "hard" }],
  pen: { 0: [48.2, 7.4], 1: "M13.3 20.75 L28.7 20.75" },
};
