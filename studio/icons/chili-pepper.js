import { solid } from "./kit.js";
const C = { base: "#FF4438", shade: "#D12A20", light: "#FFD5CF", stem: "#3DBE6E", stemShade: "#2A9557", heat: "#FF9A2E" };
// A chili hanging from a green cap at the top right, its plump body sweeping down and left to a hooked tip.
// It shakes and heat waves rise beside it.
const CHILI = "M30 9 C35.5 8.2 39.6 11.5 39 17 C38 28 28.5 38.5 15 41.8 Q9.5 43 7 40.6 Q12.5 39.6 16.5 36 C23.5 29.5 27.8 22.5 28.4 15.5 C28.6 12 28.4 9.4 30 9 Z";
const CAP = "M27 12.5 Q28.5 6.8 33.8 6.6 Q39.6 6.8 41 12.8 Q37.4 11.2 34.2 14 Q31 11.2 27 12.5 Z";
const STEM = "M34 7.5 C33.8 5 35.5 3.8 38.5 4";
const STEM_G = "M32.7 7.6 C32.3 4.2 34.8 2.6 38.6 2.8 L38.4 5.2 C36 5.1 35.1 6 35.3 7.4 Z";
const HEAT = "M14 16 C12.5 14 15.5 12.5 14 10 M20.5 13 C19 11 22 9.5 20.5 7";
const wave = (x, y) => `M${x - 0.7} ${y + 0.6} C${x - 2.8} ${y - 2.2} ${x + 0.6} ${y - 3.4} ${x - 0.8} ${y - 5.2} L${x + 0.8} ${y - 6.4} C${x + 2.6} ${y - 3.9} ${x - 0.6} ${y - 2.6} ${x + 0.7} ${y - 0.6} Z`;
export default {
  name: "chili-pepper", label: "Chili pepper", group: "Fruits & vegetables", story: "Chili shakes and heat waves rise", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="heat" opacity="0"><path d="${HEAT}" fill="none" stroke="${C.heat}" stroke-width="2.2" stroke-linecap="round"/></g>
  <g data-part="chili">
    ${solid(CHILI, C, 1.6)}
    <path class="hl" d="M35.5 17 C34.5 24 30 30 24 34" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
    <path d="${STEM}" fill="none" stroke="${C.stemShade}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="${CAP}" fill="${C.stem}" stroke="${C.stem}" stroke-width="1.4" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <g data-part="heat" opacity="0"><path d="${wave(14, 16)} ${wave(20.5, 13)}"/></g>
  <g data-part="chili"><path d="${CHILI}"/><path d="${STEM_G}"/><path class="gap" d="${CAP}"/><path d="${CAP}"/></g>`,
  line: `
  <g data-part="heat" opacity="0"><path d="${HEAT}"/></g>
  <g data-part="chili"><path class="s" d="${CHILI}"/><path d="${STEM}"/><path class="s ac" d="${CAP}"/></g>`,
  parts: { heat: null, chili: null },
  motion: [
    { verb: "ring", sfx: "sizzle", part: "chili", pivot: [34, 8], style: "rattle", amp: 7, cycles: 4, tone: "none" },
    { verb: "light", glow: "heat", flicker: true, hold: 500, tone: "none", delay: 120 },
  ],
  pen: { 1: [82.4, 7.1] },
};
