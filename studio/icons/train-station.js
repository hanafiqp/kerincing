import { solid, gloss } from "./kit.js";
const C = { base: "#20A39E", shade: "#13807B", light: "#DDF5F3", roof: "#F28C4A", roofShade: "#C9662A", hand: "#1F3A5F" };
// Station hall with a big arched entrance, under a clock tower. The minute hand ticks on.
const TOWER = "M17 26 V11.4 A2 2 0 0 1 17.7 9.9 L22.7 5.2 A2 2 0 0 1 25.3 5.2 L30.3 9.9 A2 2 0 0 1 31 11.4 V26 Z";
const FACE = `cx="24" cy="16" r="5.6"`;
const HALL = "M7.5 22 H40.5 A2.5 2.5 0 0 1 43 24.5 V44 H5 V24.5 A2.5 2.5 0 0 1 7.5 22 Z";
const ARCH = "M14.5 44 V35.5 A9.5 9.5 0 0 1 33.5 35.5 V44 Z";
export default {
  name: "train-station", label: "Train station", group: "Buildings", story: "The station clock ticks on as a train pulls in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TOWER, { base: C.roof, shade: C.roofShade }, 1.2)}
  <circle ${FACE} fill="${C.light}"/>
  <path d="M24 16 H27" stroke="${C.hand}" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="hand"><path d="M24 16 V11.8" stroke="${C.hand}" stroke-width="1.6" stroke-linecap="round"/></g>
  <circle cx="24" cy="16" r="1.2" fill="${C.hand}"/>
  ${solid(HALL, C, 1.4)}
  <path d="${ARCH}" fill="${C.light}"/>
  <path class="dt" d="M24 26 V44 M14.5 37 H33.5" stroke="${C.base}" stroke-width="1.4" opacity=".55"/>
  ${gloss(8, 24, 6)}
</svg>`,
  glyph: `
  <path d="${TOWER}"/><circle class="ko" ${FACE}/>
  <rect x="23.1" y="15.1" width="4.6" height="1.8" rx=".9"/>
  <g data-part="hand"><rect x="23.2" y="11" width="1.6" height="5.8" rx=".8"/></g>
  <path class="gap" d="${HALL}"/><path d="${HALL}"/><path class="ko" d="${ARCH}"/>`,
  line: `
  <path class="s" d="${TOWER}"/><circle class="s lt" ${FACE}/>
  <path d="M24 16 H26.6"/>
  <g data-part="hand"><path d="M24 16 V12.4"/></g>
  <path class="s" d="${HALL}"/><path class="s lt" d="${ARCH}"/>`,
  parts: { hand: null },
  motion: [{ verb: "spin", part: "hand", pivot: [24, 16], style: "tick", step: 30, steps: 4, sfx: "train" }],
  pen: { 4: [38.6, 7.4] },
};
