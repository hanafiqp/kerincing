import { solid } from "./kit.js";
const C = { base: "#FF4561", shade: "#D12A46", light: "#FFD3DB", stem: "#4E9A2E", leaf: "#3DBE6E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A cherry pair on two stems joined at the top, with one leaf. The right cherry swings a beat behind.
const L = disc(15, 35, 8), R = disc(32.5, 36, 7.5);
const STEM_L = "M26 6 Q18 14 15.5 27";
const STEM_R = "M26 6 Q30.5 18 32.5 28.5";
// Glyph stems: thin filled curves (the glyph layer has no strokes).
const STEM_L_G = "M25 5.2 Q16.6 13.6 14.2 26.8 L16.8 27.2 Q19.4 14.4 27 6.8 Z";
const STEM_R_G = "M24.8 6.4 Q29.2 18.2 31.2 28.6 L33.8 28.4 Q31.8 17.8 27.2 5.6 Z";
const LEAF = "M26.5 6.5 Q33 1 41 4.5 Q35 11.5 26.5 6.5 Z";
export default {
  name: "cherry", label: "Cherry", group: "Fruits & vegetables", story: "Cherry pair swings on its stems", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pair">
    <path d="${LEAF}" fill="${C.leaf}"/>
    <path d="${STEM_L}" fill="none" stroke="${C.stem}" stroke-width="2.2" stroke-linecap="round"/>
    ${solid(L, C, 1.4)}<circle cx="11.5" cy="31.5" r="1.8" fill="#fff" opacity=".55"/>
    <g data-part="right"><path d="${STEM_R}" fill="none" stroke="${C.stem}" stroke-width="2.2" stroke-linecap="round"/>
      ${solid(R, C, 1.4)}<circle cx="29.5" cy="33" r="1.6" fill="#fff" opacity=".55"/></g></g>
</svg>`,
  glyph: `
  <g data-part="pair"><path d="${LEAF}"/><path d="${STEM_L_G}"/><path d="${L}"/>
    <g data-part="right"><path d="${STEM_R_G}"/><path class="gap" d="${R}"/><path d="${R}"/></g></g>`,
  line: `
  <g data-part="pair"><path class="s ac" d="${LEAF}"/><path d="${STEM_L}"/><path class="s" d="${L}"/>
    <g data-part="right"><path d="${STEM_R}"/><path class="s" d="${R}"/></g></g>`,
  parts: { pair: null, right: "pair" },
  motion: [{ verb: "ring", sfx: "boing", part: "pair", pivot: [26, 6], amp: 9, cycles: 3, tone: "none", lag: { part: "right", pivot: [26, 6], amp: 12 } }],
  pen: { 0: "M39.75 4.97 L27.82 6.54", 2: [10.4, 6.2], 4: [22.4, 6.2] },
};
