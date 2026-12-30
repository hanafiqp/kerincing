import { solid, gloss } from "./kit.js";
const C = { base: "#E2A04E", shade: "#B5762C", light: "#FBE3C1", dough: "#FFF1D6", doughShade: "#EBD3A6" };
// Seen from above: a wooden pin lying across a ball of dough. It rolls toward you and the dough spreads.
const DOUGH = "M6 33 A18 9 0 1 0 42 33 A18 9 0 1 0 6 33 Z";
const KNOB_L = "M6.5 17.5 H11 V22.5 H6.5 A2.5 2.5 0 0 1 6.5 17.5 Z";
const KNOB_R = "M37 17.5 H41.5 A2.5 2.5 0 0 1 41.5 22.5 H37 Z";
const BARREL = "M13 15 H35 A3 3 0 0 1 38 18 V22 A3 3 0 0 1 35 25 H13 A3 3 0 0 1 10 22 V18 A3 3 0 0 1 13 15 Z";
export default {
  name: "rolling-pin", label: "Rolling pin", group: "Kitchen", story: "Pin rolls over, dough spreads", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="dough">${solid(DOUGH, { base: C.dough, shade: C.doughShade }, 1.6)}
    <circle class="dt" cx="15" cy="36" r="1" fill="${C.doughShade}"/><circle class="dt" cx="31" cy="38" r="1" fill="${C.doughShade}"/></g>
  <g data-part="pin">${solid(KNOB_L, C, 1)}${solid(KNOB_R, C, 1)}${solid(BARREL, C, 1.4)}
    <rect class="dt" x="14" y="21.6" width="20" height="1.5" rx=".75" fill="${C.shade}" opacity=".6"/>${gloss(14, 17, 14)}</g>
</svg>`,
  glyph: `
  <g data-part="dough"><path d="${DOUGH}"/></g>
  <g data-part="pin"><path class="gap" d="${KNOB_L}"/><path d="${KNOB_L}"/><path class="gap" d="${KNOB_R}"/><path d="${KNOB_R}"/>
    <path class="gap" d="${BARREL}"/><path d="${BARREL}"/></g>`,
  line: `
  <g data-part="dough"><path class="s lt" d="${DOUGH}"/></g>
  <g data-part="pin"><path class="s" d="${KNOB_L}"/><path class="s" d="${KNOB_R}"/><path class="s" d="${BARREL}"/></g>`,
  parts: { dough: null, pin: null },
  motion: [
    { verb: "slide", part: "pin", by: [0, 7], hold: 260, material: "drawer" },
    { verb: "pop", part: "dough", scale: 1.1, tone: "none", delay: 180 },
  ],
  pen: { 0: [42.8, 6.4], 3: [12.2, 5.6] },
};
