import { solid, gloss } from "./kit.js";
const C = { base: "#F43F5E", shade: "#C42443", light: "#FFD3DB", hole: "#8E1630" };
const M = { base: "#B8C2CF", shade: "#8592A3" };
const BODY = "M14 21 H34 A5 5 0 0 1 39 26 V38 A5 5 0 0 1 34 43 H14 A5 5 0 0 1 9 38 V26 A5 5 0 0 1 14 21 Z";
// Shackle legs run down behind the body, so they stay in it when it lifts.
const SHACKLE = "M14 30 V17 A10 10 0 0 1 34 17 V30 H29.5 V17 A5.5 5.5 0 0 0 18.5 17 V30 Z";
const KEYHOLE = "M24 27.4 A2.6 2.6 0 0 1 25.3 32.3 V35.5 A1.3 1.3 0 0 1 22.7 35.5 V32.3 A2.6 2.6 0 0 1 24 27.4 Z";
export default {
  name: "padlock", label: "Padlock", group: "Office & tech", story: "Shackle springs up, unlocked", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shackle">${solid(SHACKLE, M, 1.4)}</g>
  ${solid(BODY, C)}
  <path d="${KEYHOLE}" fill="${C.hole}"/>
  ${gloss(14, 23.5, 12)}
</svg>`,
  glyph: `
  <g data-part="shackle"><path d="${SHACKLE}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${KEYHOLE}"/>`,
  // Fun: the steel shackle is cream, the body carries the color.
  line: `
  <g data-part="shackle"><path class="s lt" d="${SHACKLE}"/></g>
  <path class="s" d="${BODY}"/><circle class="dot" cx="24" cy="30" r="2.2"/><path d="M24 31 V35"/>`,
  parts: { shackle: null },
  motion: [{ verb: "slide", part: "shackle", by: [0, -5], hold: 520, material: "switch" }],
  pen: { 0: "M16.25 28.7 L16.25 18.16 Q16.25 16.78 16.54 15.42 L16.59 15.19 Q16.83 14.06 17.42 13.07 Q18.01 12.08 18.87 11.31 L18.96 11.23 Q19.73 10.53 20.67 10.08 Q21.61 9.63 22.63 9.46 L22.74 9.44 Q23.88 9.25 25.03 9.41 Q26.17 9.56 27.22 10.05 Q28.27 10.53 29.13 11.31 Q29.99 12.08 30.58 13.07 Q31.17 14.06 31.41 15.19 L31.46 15.42 Q31.75 16.78 31.75 18.16 L31.75 28.7", 1: [29, 6.8] },
};
