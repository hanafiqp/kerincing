import { solid, gloss } from "./kit.js";
const C = { base: "#3CC2A0", shade: "#24957A", light: "#FFF4DD", stone: "#EADFC8", bird: "#8C9BD6", birdShade: "#6574B5" };
// A bronze bust on a stone plinth, with a pigeon sitting on its head.
const HEAD = "M17.5 16 A6.5 6.5 0 1 0 30.5 16 A6.5 6.5 0 1 0 17.5 16 Z";
const BUST = "M13 31 C13 25.5 17.5 22.5 24 22.5 C30.5 22.5 35 25.5 35 31 Z";
const CAP = "M12.5 31 H35.5 A1.5 1.5 0 0 1 37 32.5 V33.5 A1.5 1.5 0 0 1 35.5 35 H12.5 A1.5 1.5 0 0 1 11 33.5 V32.5 A1.5 1.5 0 0 1 12.5 31 Z";
const BLOCK = "M14 35 H34 V41.5 A1.5 1.5 0 0 1 32.5 43 H15.5 A1.5 1.5 0 0 1 14 41.5 Z";
const BIRD = "M 20 9.6 C 20 7.2 22.2 5.9 25 6.2 C 25.6 4.6 27.6 4.1 28.9 5.3 L 31 6.1 L 29.6 7.2 C 29.8 9.4 28 11.0 25.3 11.0 H 21.4 A 1.4 1.4 0 0 1 20 9.6 Z";
export default {
  name: "statue", label: "Statue", group: "Maps & places", story: "Pigeon hops off its head and lands back", color: C.base, accent: C.bird,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BLOCK, { base: C.stone, shade: C.shade }, 1.2)}
  ${solid(CAP, { base: C.stone, shade: C.shade }, 1)}
  <rect class="dt" x="18" y="37.5" width="12" height="2" rx="1" fill="${C.shade}" opacity=".5"/>
  <path d="${BUST}" fill="${C.base}"/>
  <path d="${HEAD}" fill="${C.base}"/>
  <path class="dt" d="M22 26 C23 27 25 27 26 26" fill="none" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/>
  <path class="hl" d="M20 14 A4.5 4.5 0 0 1 23 11" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="bird"><path d="${BIRD}" fill="${C.bird}"/><circle cx="27.6" cy="6.6" r=".8" fill="#1b2340"/></g>
</svg>`,
  glyph: `
  <path d="${BLOCK}"/><path class="gap" d="${CAP}"/><path d="${CAP}"/>
  <path class="gap" d="${BUST}"/><path d="${BUST}"/><path d="${HEAD}"/>
  <g data-part="bird"><path class="gap" d="${BIRD}"/><path d="${BIRD}"/></g>`,
  line: `
  <path class="s lt" d="${BLOCK}"/><path class="s lt" d="${CAP}"/>
  <path class="s" d="${BUST}"/><path class="s" d="${HEAD}"/>
  <g data-part="bird"><path class="s ac" d="${BIRD}"/></g>`,
  parts: { bird: null },
  motion: [{ verb: "slide", part: "bird", by: [10, 0.5], hold: 450, material: "none", sfx: "chirp" }],
  pen: { 0: [30.2, 5.6], 1: "M12.3 33 L35.7 33" },
};
