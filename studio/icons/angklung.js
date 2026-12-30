import { solid } from "./kit.js";
const C = { base: "#E2B23E", shade: "#B4841B", light: "#FBEBC0", inside: "#F6D98A" };
// Angklung (Sundanese bamboo rattle): a bamboo frame with a thick base tube; two tuned tubes,
// a long one and a short one, pass through the top rail and stand in slots in the base.
// The upper front of each tube is cut away (the cream "inside"), the cut sits lower on the short tube.
const FRAME = "M6.5 6.5 A1.5 1.5 0 0 1 9.5 6.5 V9 H38.5 V6.5 A1.5 1.5 0 0 1 41.5 6.5 V38 H38.5 V12 H9.5 V38 H6.5 Z";
const BASE = "M7 37 H41 A3 3 0 0 1 41 43 H7 A3 3 0 0 1 7 37 Z";
// Line layer: posts and rail as single lines (thin bamboo), so the fun style stays light.
const FRAME_L = "M8 6.5 V37 M40 6.5 V37 M8 10.5 H40";
// Line layer: the cut of each tube is one arc, not a closed shape.
const CUT_L = "M12.5 19.5 C15 24.5 21 24.5 23.5 19.5 M26.5 24.5 C28.5 28.6 33.5 28.6 35.5 24.5";
const TUBE1 = `x="12.5" y="9" width="11" height="31" rx="3.5"`;
const TUBE2 = `x="26.5" y="9" width="9" height="31" rx="3.5"`;
const IN1 = "M14.8 12 H21.2 V20.5 C19.5 24 16.5 24 14.8 20.5 Z";
const IN2 = "M28.6 12 H33.4 V25.6 C32.2 28.4 29.8 28.4 28.6 25.6 Z";
export default {
  name: "angklung", label: "Angklung", group: "Indonesia", story: "Shaken side to side, the bamboo rings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="angklung">
    <rect class="sh" ${TUBE1} fill="${C.shade}" transform="translate(0 1)"/><rect ${TUBE1} fill="${C.base}"/>
    <rect class="sh" ${TUBE2} fill="${C.shade}" transform="translate(0 1)"/><rect ${TUBE2} fill="${C.base}"/>
    <path d="${IN1}" fill="${C.inside}"/><path d="${IN2}" fill="${C.inside}"/>
    <rect class="hl" x="14.5" y="26" width="1.6" height="11" rx=".8" fill="#fff" opacity=".35"/>
    <rect class="dt" x="12.5" y="31" width="11" height="1.4" fill="${C.shade}"/><rect class="dt" x="26.5" y="33" width="9" height="1.4" fill="${C.shade}"/>
    ${solid(FRAME, C, 1.2)}
    ${solid(BASE, C, 1.2)}
    <rect class="dt" x="6" y="39.4" width="36" height="1.4" fill="${C.shade}" opacity=".7"/></g>
</svg>`,
  glyph: `
  <g data-part="angklung"><rect ${TUBE1}/><rect ${TUBE2}/><path class="ko" d="${IN1}"/><path class="ko" d="${IN2}"/>
    <path class="gap" d="${FRAME}"/><path d="${FRAME}"/><path class="gap" d="${BASE}"/><path d="${BASE}"/></g>`,
  line: `
  <g data-part="angklung"><rect class="s" ${TUBE1}/><rect class="s" ${TUBE2}/>
    <path d="${CUT_L}"/><path d="${FRAME_L}"/><path class="s" d="${BASE}"/></g>`,
  parts: { angklung: null },
  motion: [{ verb: "ring", part: "angklung", pivot: [24, 7], style: "rattle", amp: 4, tone: "bell", pitch: 784 }],
  pen: { 0: [51.2, 5.9], 4: "M42.7 40 L5.3 40" },
};
