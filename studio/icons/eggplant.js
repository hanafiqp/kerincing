import { solid } from "./kit.js";
const C = { base: "#9B5DE5", shade: "#7440C2", light: "#EBDDFF", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A plump eggplant leaning left: narrow neck at the top right under a green cap, round bottom at the lower left.
// It wobbles on its round bottom.
const BODY = "M29 12 C35.5 12.5 38.5 18 37.5 25 C36.5 33 33 40 25 43 C17 46 8.5 41.5 8.5 34 C8.5 27 15 24 19.5 20.5 C23 17.5 23.5 12 29 12 Z";
const CAP = "M22.5 14.5 Q24.5 9.5 30.5 9 Q36.5 9 39.5 13.5 Q35.5 13.5 34.5 17.5 Q31.5 14.5 28.5 17.5 Q27.5 14 22.5 14.5 Z";
const STEM = "M31 9.5 C31 7 32.5 5 35 4.5";
export default {
  name: "eggplant", label: "Eggplant", group: "Fruits & vegetables", story: "Eggplant wobbles on its round bottom", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="plant">${solid(BODY, C, 1.6)}
    <path class="hl" d="M13 32 C13.5 28 16.5 26 20 24" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${STEM}" fill="none" stroke="${C.leafShade}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="${CAP}" fill="${C.leaf}" stroke="${C.leaf}" stroke-width="1.4" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="plant"><path d="${BODY}"/>
    <path class="ko dt" d="M12 32.2 C12.4 27.4 15.8 24.8 19.6 22.8 L20.4 24.8 C17 26.6 14.3 28.8 14 32 Z"/>
    <path d="M29.8 9.6 C29.7 6 31.8 3.6 34.8 3.2 L35.2 5.8 C33.3 6.2 32.2 7.6 32.2 9.6 Z"/>
    <path class="gap" d="${CAP}"/><path d="${CAP}"/></g>`,
  line: `
  <g data-part="plant"><path class="s" d="${BODY}"/><path d="M13.5 31.5 C14 28.5 16.5 26.5 19.5 25"/>
    <path d="${STEM}"/><path class="s ac" d="${CAP}"/></g>`,
  parts: { plant: null },
  motion: [{ verb: "ring", sfx: "boing", part: "plant", pivot: [20, 44], amp: 9, cycles: 3, tone: "none" }],
  pen: { 0: [17, 6.7] },
};
