import { solid } from "./kit.js";
const C = { base: "#9775FA", shade: "#7048E8", light: "#E9E1FF", mint: "#38D9A9", mintShade: "#1FAE84" };
// A puffy pillow with pinched corners and a turndown mint on top.
const PILLOW = "M9 11.5 Q24 15.5 39 11.5 Q43.5 10.5 43 15 Q40.5 25.5 43 36 Q43.5 40.5 39 39.5 Q24 35.5 9 39.5 Q4.5 40.5 5 36 Q7.5 25.5 5 15 Q4.5 10.5 9 11.5 Z";
const MINT = "M21.5 23 H26.5 A1.5 1.5 0 0 1 28 24.5 V27 A1.5 1.5 0 0 1 26.5 28.5 H21.5 A1.5 1.5 0 0 1 20 27 V24.5 A1.5 1.5 0 0 1 21.5 23 Z";
const TWIST = "M20 25.75 L17 23.5 V28 Z M28 25.75 L31 23.5 V28 Z";
export default {
  name: "pillow", label: "Pillow", group: "Housekeeping", story: "Pillow squishes, puffs up, mint hops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pillow"><g data-part="puff">
    ${solid(PILLOW, C, 1.8)}
    <path class="dt" d="M9 15 Q11 25.5 9 36" fill="none" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="1.6 2"/>
    <path class="hl" d="M11 15.5 Q17 17.5 23 17.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <g data-part="mint"><path d="${TWIST}" fill="${C.mintShade}"/><path d="${MINT}" fill="${C.mint}"/><rect class="dt" x="20" y="25" width="8" height="1.4" fill="#fff" opacity=".7"/></g></g></g>
</svg>`,
  glyph: `
  <g data-part="pillow"><g data-part="puff">
    <path d="${PILLOW}"/><path class="ko dt" d="M8.3 15.2 Q10.3 25.5 8.3 35.8 L9.7 35.8 Q11.7 25.5 9.7 15.2 Z"/>
    <g data-part="mint"><path class="ko" d="${TWIST}"/><path class="ko" d="${MINT}"/></g></g></g>`,
  line: `
  <g data-part="pillow"><g data-part="puff">
    <path class="s" d="${PILLOW}"/><path class="dt" d="M10 16.5 Q12 25.5 10 34.5"/>
    <g data-part="mint"><path class="s lt" d="${MINT}"/><path class="dt" d="M20 25.75 L17.5 24 M28 25.75 L30.5 24"/></g></g></g>`,
  parts: { pillow: null, puff: "pillow", mint: "puff" },
  motion: [
    { verb: "press", part: "puff", depth: 2.2, squash: "pillow", hold: 120 },
    { verb: "slide", part: "mint", by: [0, -6], hold: 60, material: "switch", delay: 230 },
  ],
  pen: { 0: [39.2, 7.4] },
};
