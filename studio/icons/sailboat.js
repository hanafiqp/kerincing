import { solid } from "./kit.js";
const C = { base: "#12B5A0", shade: "#0B8A79", light: "#D4F7F1", sail: "#FFFFFF", mast: "#5A4636", water: "#7FB2FF" };
// Side view: a hull, one mast, a big mainsail behind it and a jib in front. The whole boat rocks from the keel.
const HULL = "M5 32 H43 L38.6 39 A2 2 0 0 1 36.9 40 H11.1 A2 2 0 0 1 9.4 39 Z";
const MAIN = "M24 5.5 V29 H7.5 A1 1 0 0 1 6.7 27.4 L22.3 5.5 A1 1 0 0 1 24 5.5 Z";
const JIB = "M27 9 V29 H40.5 A1 1 0 0 0 41.3 27.4 L28.7 8.5 A1 1 0 0 0 27 9 Z";
const JIB_G = "M28.5 11 V29 H40.5 A1 1 0 0 0 41.3 27.4 L30.1 10.5 A1 1 0 0 0 28.5 11 Z";
const WAVE = "M6 43 Q9.5 41 13 43 T20 43 T27 43 T34 43 T41 43";
const WAVE_G = "M6 42 Q9.5 40 13 42 T20 42 T27 42 T34 42 T41 42 V44.2 Q37.5 42.2 34 44.2 T27 44.2 T20 44.2 T13 44.2 T6 44.2 Z";
export default {
  name: "sailboat", label: "Sailboat", group: "Vehicles", story: "Sail fills with wind, boat heels and rocks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="boat">
    <rect x="24" y="4.5" width="2" height="28" rx="1" fill="${C.mast}"/>
    <g data-part="main"><path d="${MAIN}" fill="${C.base}"/><path class="dt" d="M21.5 11 L11 26" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/></g>
    <path d="${JIB}" fill="${C.light}"/>
    ${solid(HULL, { base: C.base, shade: C.shade }, 1.4)}
    <rect class="dt" x="8" y="34" width="32" height="1.6" fill="${C.light}"/></g>
  <path class="dt" d="${WAVE}" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="boat">
    <rect x="22.6" y="4.5" width="2.4" height="28" rx="1.2"/>
    <g data-part="main"><path d="${MAIN}"/></g>
    <path d="${JIB_G}"/>
    <path class="gap" d="${HULL}"/><path d="${HULL}"/></g>
  <path class="dt" d="${WAVE_G}"/>`,
  line: `
  <g data-part="boat">
    <path d="M24 4.5 V32"/>
    <g data-part="main"><path class="s" d="${MAIN}"/></g>
    <path class="s lt" d="${JIB}"/>
    <path class="s" d="${HULL}"/></g>`,
  parts: { boat: null, main: "boat" },
  motion: [
    { verb: "ring", part: "boat", pivot: [24, 40], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "open", sfx: "wind", part: "main", hinge: [24, 18], mode: "fold", axis: "x", fold: 1.14, hold: 500, material: "soft" },
  ],
  pen: { 1: [56, 6.2], 3: [50, 6.2] },
};
