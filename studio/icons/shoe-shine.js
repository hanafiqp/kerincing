import { solid, gloss } from "./kit.js";
const C = { base: "#E03131", shade: "#B02525", light: "#FFD8D8", sole: "#FFE8CC", soleShade: "#D9B88F", wood: "#F59F00", woodShade: "#C47A00", bristle: "#FFF3BF", spark: "#FFD43B" };
// A shoe, toe to the right; a brush resting on the toe cap buffs it, then sparkles twinkle.
const SHOE = "M5 31 V22 A3 3 0 0 1 8 19 H13.5 C15.5 19 16.8 20.6 19 22 L27 25.8 C33 26.8 41 27.8 42.6 32 A2.5 2.5 0 0 1 40.2 35 H5 Z";
// Sole with a raised heel block at the back, so it reads as a dress shoe.
const SOLE = "M5 34 H41 A2.5 2.5 0 0 1 43.5 36.5 A2.5 2.5 0 0 1 41 39 H14 V40 A1.5 1.5 0 0 1 12.5 41.5 H6.5 A1.5 1.5 0 0 1 5 40 Z";
// The brush is drawn level, then tilted to sit on the sloping toe (the tilt lives on an inner group, not on the moving part).
const BLOCK = "M28.5 15 H38.5 A2.5 2.5 0 0 1 41 17.5 V18 A2.5 2.5 0 0 1 38.5 20.5 H28.5 A2.5 2.5 0 0 1 26 18 V17.5 A2.5 2.5 0 0 1 28.5 15 Z";
const TILT = `transform="rotate(10 33.5 26)"`;
const BRISTLES = "M27.5 20.5 H39.5 V23.5 A1.5 1.5 0 0 1 38 25 H29 A1.5 1.5 0 0 1 27.5 23.5 Z";
const star = (cx, cy, r, k = 0.26) =>
  `M${cx} ${cy - r} Q${cx + r * k} ${cy - r * k} ${cx + r} ${cy} Q${cx + r * k} ${cy + r * k} ${cx} ${cy + r} Q${cx - r * k} ${cy + r * k} ${cx - r} ${cy} Q${cx - r * k} ${cy - r * k} ${cx} ${cy - r} Z`;
const BIG = star(12, 12.5, 4.5), SMALL = star(18.5, 8, 2.6);
export default {
  name: "shoe-shine", label: "Shoe shine", group: "Housekeeping", story: "Brush buffs, the shoe sparkles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SOLE, { base: C.sole, shade: C.soleShade }, 1.2)}
  <path d="${SHOE}" fill="${C.base}"/>
  <path class="dt" d="M17 24.5 L19.5 21.5 M20.5 26 L23 23" fill="none" stroke="${C.light}" stroke-width="1.4" stroke-linecap="round"/>
  <path class="dt" d="M5 27 H12" fill="none" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/>
  <path class="hl" d="M32 29 C35 29.3 38 30 39.8 31.2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>
  <path data-part="spark" d="${BIG}" fill="${C.spark}" opacity="0"/>
  <path data-part="spark2" d="${SMALL}" fill="${C.spark}" opacity="0"/>
  <g data-part="brush"><g ${TILT}><path d="${BRISTLES}" fill="${C.bristle}"/>
    <path class="dt" d="M30.5 21.5 V24 M33.5 21.5 V24 M36.5 21.5 V24" fill="none" stroke="${C.woodShade}" stroke-width="1" stroke-linecap="round"/>
    ${solid(BLOCK, { base: C.wood, shade: C.woodShade }, 1)}${gloss(29, 16.3, 7)}</g></g>
</svg>`,
  glyph: `
  <path d="${SOLE}"/><path class="gap" d="${SHOE}"/><path d="${SHOE}"/>
  <path class="ko dt" d="M16.4 24.1 L18.9 21.1 L20.1 22 L17.6 25 Z M19.9 25.6 L22.4 22.6 L23.6 23.5 L21.1 26.5 Z"/>
  <path data-part="spark" d="${BIG}" opacity="0"/><path data-part="spark2" d="${SMALL}" opacity="0"/>
  <g data-part="brush"><g ${TILT}><path class="gap" d="${BRISTLES}"/><path d="${BRISTLES}"/><path class="gap" d="${BLOCK}"/><path d="${BLOCK}"/></g></g>`,
  line: `
  <path class="s lt" d="${SOLE}"/><path class="s" d="${SHOE}"/><path class="dt" d="M17.5 24.5 L20 21.8"/>
  <path data-part="spark" class="s lt" d="${BIG}" opacity="0"/><path data-part="spark2" class="s lt" d="${SMALL}" opacity="0"/>
  <g data-part="brush"><g ${TILT}><path class="s lt" d="${BRISTLES}"/><path class="s" d="${BLOCK}"/></g></g>`,
  parts: { spark: null, spark2: null, brush: null },
  motion: [
    { verb: "ring", part: "brush", pivot: [33.5, 27], style: "rattle", amp: 9, tone: "none" },
    { verb: "light", glow: "spark", rays: "spark2", hold: 450, tone: "ping", delay: 950 },
  ],
  pen: { 0: [45.8, 6.4], 1: [31.4, 6.8], 5: "M28.8 22.75 L38.2 22.75", 6: "M39.7 17.75 L27.3 17.75" },
};
