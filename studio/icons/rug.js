import { solid, gloss } from "./kit.js";
const C = { base: "#F2604F", shade: "#C8412F", light: "#FFF0D6", under: "#F2C9A6", band: "#3F86F0", bandShade: "#2B66C4", coin: "#FFC93D", coinShade: "#DB9A12" };
// A rug from above: red field with a cream diamond, a blue band and a chunky cream fringe at each end.
// The right end is flipped over the rug and a lost coin turns up on the floor under it.
const FIELD = "M12 10 H33 V38 H12 A2 2 0 0 1 10 36 V12 A2 2 0 0 1 12 10 Z";
const BAND_L = "M10 10 H15.5 V38 H10 Z";
const BAND_R = "M32.5 10 H38 V38 H32.5 Z";
const FR_L = "M10.5 10 H7.5 A3.5 3.5 0 0 0 7.5 17 A3.5 3.5 0 0 0 7.5 24 A3.5 3.5 0 0 0 7.5 31 A3.5 3.5 0 0 0 7.5 38 H10.5 Z";
const FR_R = "M37.5 10 H40.5 A3.5 3.5 0 0 1 40.5 17 A3.5 3.5 0 0 1 40.5 24 A3.5 3.5 0 0 1 40.5 31 A3.5 3.5 0 0 1 40.5 38 H37.5 Z";
const UNDER = "M32.5 10 H40.5 A3.5 3.5 0 0 1 40.5 17 A3.5 3.5 0 0 1 40.5 24 A3.5 3.5 0 0 1 40.5 31 A3.5 3.5 0 0 1 40.5 38 H32.5 Z";
const DIAMOND = "M24 15.5 L29.5 24 L24 32.5 L18.5 24 Z";
export default {
  name: "rug", label: "Rug", group: "Home & furniture", story: "End flips over, a lost coin shines", color: C.base, accent: C.band,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="coin"><circle cx="37.4" cy="20.5" r="4" fill="${C.coin}"/><circle class="dt" cx="37.4" cy="20.5" r="1.6" fill="${C.coinShade}"/></g>
  <path d="${FR_L}" fill="${C.light}"/>${solid(FIELD, C, 1)}
  <path d="${BAND_L}" fill="${C.band}"/><path d="${DIAMOND}" fill="${C.light}"/>
  <g data-part="end"><path d="${FR_R}" fill="${C.light}"/><path d="${BAND_R}" fill="${C.band}"/></g>
  <g data-part="under" opacity="0"><path d="${UNDER}" fill="${C.light}"/><rect class="dt" x="32.5" y="10" width="5" height="28" fill="${C.under}"/></g>
</svg>`,
  glyph: `
  <g data-part="coin"><circle cx="37.4" cy="20.5" r="4"/></g>
  <path d="${FR_L}"/><path class="gap" d="${FIELD}"/><path d="${FIELD}"/><path class="gap" d="${BAND_L}"/><path d="${BAND_L}"/>
  <path class="ko" d="${DIAMOND}"/>
  <g data-part="end"><path class="gap" d="${FR_R}"/><path d="${FR_R}"/><path class="gap" d="${BAND_R}"/><path d="${BAND_R}"/></g>
  <g data-part="under" opacity="0"><path class="gap" d="${UNDER}"/><path d="${UNDER}"/></g>`,
  line: `
  <g data-part="coin"><circle class="s lt" cx="37.4" cy="20.5" r="4"/><circle class="lit" cx="37.4" cy="20.5" r="3"/></g>
  <path class="s lt" d="${FR_L}"/><path class="s" d="${FIELD}"/><path class="s ac" d="${BAND_L}"/>
  <path class="s lt" d="${DIAMOND}"/>
  <g data-part="end"><path class="s lt" d="${FR_R}"/><path class="s ac" d="${BAND_R}"/></g>
  <g data-part="under" opacity="0"><path class="s lt" d="${UNDER}"/></g>`,
  parts: { coin: null, end: null, under: null },
  motion: [
    { verb: "open", part: "end", hinge: [32.5, 24], mode: "fold", axis: "x", fold: -0.95, back: "under", hold: 900, material: "soft" },
    { verb: "pop", part: "coin", scale: 1.35, delay: 420, sfx: "coin" },
  ],
  pen: { 5: [2.6, 5.6] },
};
