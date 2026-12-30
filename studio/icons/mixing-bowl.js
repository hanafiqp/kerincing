import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B9E", shade: "#D9477B", light: "#FFDDE9", batter: "#FFF3D6", batterShade: "#EED9A8", wood: "#E7B27A", woodShade: "#C08A52" };
// Wide bowl of batter with a wooden spoon standing in it; the spoon stirs back and forth.
const BOWL = "M4 20 H44 C44 32 36 40 24 40 C12 40 4 32 4 20 Z";
const FOOT = "M17 38 H31 V41 A2 2 0 0 1 29 43 H19 A2 2 0 0 1 17 41 Z";
const BATTER = "M4 20 A20 4.5 0 1 0 44 20 A20 4.5 0 1 0 4 20 Z";
const SPOON = "M22.05 19.93 L34.55 4.43 A2.5 2.5 0 0 1 38.45 7.57 L25.95 23.07 Z";
export default {
  name: "mixing-bowl", label: "Mixing bowl", group: "Kitchen", story: "Spoon stirs the batter round", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FOOT}" fill="${C.shade}"/>
  ${solid(BOWL, C, 1.6)}
  <path d="${BATTER}" fill="${C.batter}"/>
  <path class="dt" d="M12 20.5 C16 18.5 20 22.5 24 20.5 S32 18.5 36 20.5" fill="none" stroke="${C.batterShade}" stroke-width="1.6" stroke-linecap="round"/>
  ${gloss(9, 27, 7)}
  <g data-part="spoon">${solid(SPOON, { base: C.wood, shade: C.woodShade }, 1)}</g>
  <ellipse class="dt" cx="24" cy="21.8" rx="4.2" ry="1.5" fill="${C.batter}"/>
</svg>`,
  glyph: `
  <path d="${FOOT}"/>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/><path class="ko" d="${BATTER}"/>
  <g data-part="spoon"><path d="${SPOON}"/></g>`,
  line: `
  <path class="s" d="${FOOT}"/>
  <path class="s" d="${BOWL}"/><path class="s lt" d="${BATTER}"/>
  <g data-part="spoon"><path class="s ac" d="${SPOON}"/></g>`,
  parts: { spoon: null },
  // The spoon pivots where it dips into the batter surface.
  motion: [{ verb: "ring", part: "spoon", pivot: [24, 21.5], style: "swing", amp: 16, cycles: 2, tone: "none", sfx: "swoosh" }],
  pen: { 0: "M18.3 40.5 L29.7 40.5", 1: [49.4, 7.2], 2: [68, 6.2], 3: "M24.81 20.49 L37.25 5.07" },
};
