import { solid, gloss } from "./kit.js";
const C = { base: "#4FA3F7", shade: "#2E7FD6", light: "#DDEEFF", eye: "#FFFFFF", iris: "#4FA3F7", drop: "#7CC4FF" };
// A squeeze bottle held upside down over an open eye: squeeze, one drop falls.
const BOTTLE = "M19 3 H29 A3 3 0 0 1 32 6 V16 A3 3 0 0 1 29 19 H19 A3 3 0 0 1 16 16 V6 A3 3 0 0 1 19 3 Z";
const NOZZLE = "M19.5 19 H28.5 L25.5 26.5 A1.5 1.5 0 0 1 24 27.5 A1.5 1.5 0 0 1 22.5 26.5 Z";
const LABEL = `x="19" y="7" width="10" height="7.5" rx="1.5"`;
const DROP = "M24 28.5 C25.5 30.5 27 31.8 27 33.4 A3 3 0 0 1 21 33.4 C21 31.8 22.5 30.5 24 28.5 Z";
const EYE = "M5 38.5 Q24 24 43 38.5 Q24 53 5 38.5 Z";
const IRIS = `cx="24" cy="38.5" r="5"`;
export default {
  name: "eye-drops", label: "Eye drops", group: "Health", story: "Bottle squeezes, one drop falls", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${EYE}" fill="${C.eye}"/>
  <path class="sh" d="M7.5 39.8 Q24 51 40.5 39.8 Q24 49.5 7.5 39.8 Z" fill="${C.light}"/>
  <circle ${IRIS} fill="${C.iris}"/><circle cx="24" cy="38.5" r="2.2" fill="#1B2A4A"/>
  <circle class="dt" cx="25.8" cy="36.8" r="1" fill="#fff"/>
  <g data-part="dropFall"><path data-part="drop" d="${DROP}" fill="${C.drop}" opacity="0"/></g>
  <g data-part="bottle">${solid(NOZZLE, { base: C.light, shade: C.shade }, 1)}${solid(BOTTLE, C, 1.4)}
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="21" y="9.5" width="6" height="1.4" rx=".7" fill="${C.base}"/><rect class="dt" x="21" y="11.6" width="4" height="1.4" rx=".7" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <path d="${EYE}"/><path class="ko" d="M9.5 38.5 Q24 28.5 38.5 38.5 Q24 48.5 9.5 38.5 Z"/><circle ${IRIS}/><circle class="ko" cx="24" cy="38.5" r="1.8"/>
  <g data-part="dropFall"><path data-part="drop" d="${DROP}" opacity="0"/></g>
  <g data-part="bottle"><path d="${NOZZLE}"/><path class="gap" d="${BOTTLE}"/><path d="${BOTTLE}"/><rect class="ko" ${LABEL}/></g>`,
  line: `
  <path class="s lt" d="${EYE}"/><circle class="s" ${IRIS}/><circle class="dot" cx="24" cy="38.5" r="1.5"/>
  <g data-part="dropFall"><path data-part="drop" class="s" d="${DROP}" opacity="0"/></g>
  <g data-part="bottle"><path class="s lt" d="${NOZZLE}"/><path class="s" d="${BOTTLE}"/><rect class="s lt dt" ${LABEL}/></g>`,
  parts: { bottle: null, dropFall: null, drop: "dropFall" },
  motion: [
    { verb: "pop", sfx: "squish", part: "bottle", scale: 0.9, tone: "none" },
    { verb: "light", sfx: "water", glow: "drop", hold: 220, tone: "none", delay: 100 },
    { verb: "slide", part: "dropFall", by: [0, 4.5], hold: 420, material: "none", delay: 160 },
  ],
  pen: { 0: [32, 6.2], 5: [15.2, 6.2] },
};
