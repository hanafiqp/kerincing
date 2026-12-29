import { solid } from "./kit.js";
const C = { base: "#D9925A", shade: "#B36F38", light: "#F7DEC8", leaf: "#5CC35A", leafShade: "#3E9E40" };
// A young sprout (stem and two leaves) coming out of a mound of soil.
// It ducks down into the soil and springs back up.
const SOIL = "M5 44 C5 37.5 13 33.5 24 33.5 C35 33.5 43 37.5 43 44 Z";
const STEM = "M22.3 37 V21.5 H25.7 V37 Z";
const LEAF_L = "M24 22.5 C20.5 14 13.5 11 7 12.5 C8.5 20 15.5 25 24 22.5 Z";
const LEAF_R = "M24 21 C27 11 34 7 41 8 C40 17 32.5 22.5 24 21 Z";
export default {
  name: "seedling", label: "Seedling", group: "Garden", story: "Sprout ducks into the soil, springs back up", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="sprout">
    <path d="${STEM}" fill="${C.leafShade}"/>
    <path d="${LEAF_L}" fill="${C.leafShade}"/><path d="${LEAF_R}" fill="${C.leaf}"/>
    <path class="dt" d="M22 21 Q16 16 10 14 M26 19.5 Q32 13 38.5 10" fill="none" stroke="${C.light}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/></g>
  ${solid(SOIL, C, 0)}
  <path class="dt" d="M12 40 h3 M20 38 h3 M30 40 h3" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <path class="hl" d="M11 37 Q16 35 21 34.6" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="sprout"><path d="${STEM}"/><path d="${LEAF_L}"/><path d="${LEAF_R}"/></g>
  <path class="gap" d="${SOIL}"/><path d="${SOIL}"/>`,
  line: `
  <g data-part="sprout"><path class="s ac" d="${STEM}"/><path class="s ac" d="${LEAF_L}"/><path class="s ac" d="${LEAF_R}"/></g>
  <path class="s" d="${SOIL}"/>`,
  parts: { sprout: null },
  motion: [{ verb: "slide", sfx: "pop", sfxAt: 430, part: "sprout", by: [0, 8], hold: 140 }],
};
