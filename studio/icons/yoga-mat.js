import { solid, gloss } from "./kit.js";
const C = { base: "#9A6BFF", shade: "#7546DB", light: "#E8DEFF" };
// Side view: the roll sits on the left, the flat mat runs out to the right along the floor.
const CX = 14, CY = 30;
const disc = (r, cx = CX, cy = CY) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const ROLL = disc(10);
const SHEET = "M14 33.5 H41 A3 3 0 0 1 44 36.5 V37 A3 3 0 0 1 41 40 H14 Z";
// The rolled-up layers: a spiral of half circles, 3.5 units between turns.
const SPIRAL = "M15.75 30 A1.75 1.75 0 0 1 12.25 30 A3.5 3.5 0 0 1 19.25 30 A5.25 5.25 0 0 1 8.75 30";
export default {
  name: "yoga-mat", label: "Yoga mat", group: "Spa & wellness", story: "Mat rolls up, then rolls back out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sheet">${solid(SHEET, C, 1.2)}
    <rect class="dt" x="26" y="33.5" width="1.6" height="6.5" fill="${C.light}" opacity=".6"/><rect class="dt" x="34" y="33.5" width="1.6" height="6.5" fill="${C.light}" opacity=".6"/></g>
  ${solid(ROLL, C, 1.2)}
  <g data-part="swirl"><path d="${SPIRAL}" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/></g>
  ${gloss(9, 22.5, 6)}
</svg>`,
  glyph: `
  <g data-part="sheet"><path d="${SHEET}"/><rect class="ko dt" x="26" y="35.5" width="1.6" height="2.5"/><rect class="ko dt" x="34" y="35.5" width="1.6" height="2.5"/></g>
  <path class="gap" d="${ROLL}"/><path d="${ROLL}"/>
  <g data-part="swirl"><path class="ko" d="${disc(5.6)} ${disc(3.2)}" fill-rule="evenodd"/></g>`,
  line: `
  <g data-part="sheet"><path class="s" d="${SHEET}"/><path class="dt" d="M30 33.5 V40"/></g>
  <path class="s" d="${ROLL}"/>
  <g data-part="swirl"><path d="${SPIRAL}"/></g>`,
  parts: { sheet: null, swirl: null },
  motion: [
    { verb: "open", part: "sheet", hinge: [CX, 36.75], mode: "fold", axis: "x", fold: 0.42, hold: 220, material: "soft" },
    { verb: "spin", part: "swirl", pivot: [CX, CY], turns: 1, dir: 1, duration: 520, sound: "none" },
  ],
  pen: { 0: "M15.3 36.75 L42.7 36.75", 2: [34.4, 5.6] },
};
