import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3FD4", light: "#EDE5FF", metal: "#C9D2E3", metalShade: "#9AA6BD" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Ear tubes: a fat U from ear to ear, round at the ear ends, its bottom at (18, 23).
const U = "M7 7 V15 A11 11 0 0 0 29 15 V7 A3 3 0 0 0 23 7 V15 A5 5 0 0 1 13 15 V7 A3 3 0 0 0 7 7 Z";
// Soft ear tips, drawn only in the color layer.
const EAR_L = disc(10, 5.5, 2.4), EAR_R = disc(26, 5.5, 2.4);
// The chest tube hangs from the bottom of the U and curls right into the round chest piece.
const TUBE = "M15 22 V32 A9 9 0 0 0 24 41 H28 V35 H24 A3 3 0 0 1 21 32 V22 Z";
const HEAD = disc(33, 36, 8), DIAPHRAGM = disc(33, 36, 4);
export default {
  name: "stethoscope", label: "Stethoscope", group: "Health", story: "Chest piece swings, hears ba-dum", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chest">
    ${solid(TUBE, C, 1)}
    ${solid(HEAD, { base: C.metal, shade: C.metalShade }, 1.4)}
    <path d="${DIAPHRAGM}" fill="${C.light}"/>
    <circle class="dt" cx="31.3" cy="34.3" r="1" fill="#fff"/></g>
  ${solid(U, C, 1.2)}
  ${gloss(8.5, 10, 3)}
  <path d="${EAR_L}" fill="${C.metal}"/><path d="${EAR_R}" fill="${C.metal}"/>
</svg>`,
  glyph: `
  <g data-part="chest"><path d="${TUBE}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><path class="ko" d="${DIAPHRAGM}"/></g>
  <path class="gap" d="${U}"/><path d="${U}"/>
`,
  line: `
  <g data-part="chest"><path class="s" d="${TUBE}"/>
    <path class="s" d="${HEAD}"/><path class="s lt" d="${DIAPHRAGM}"/></g>
  <path class="s" d="${U}"/>
`,
  parts: { chest: null },
  motion: [{ verb: "ring", sfx: "heartbeat", part: "chest", pivot: [18, 23], style: "swing", amp: 12, cycles: 2, tone: "none" }],
  pen: { 0: "M18 23.29 L18.01 31.03 Q18.01 32.39 18.41 33.7 L18.52 34.06 Q18.81 35 19.43 35.75 Q20.04 36.51 20.87 37.03 L20.96 37.08 Q21.7 37.54 22.56 37.76 Q23.41 37.97 24.29 37.98 L26.73 38", 1: [27.2, 5.6], 3: "M9.99 5.3 L10.02 14.14 Q10.03 15.65 10.43 17.1 L10.54 17.51 Q10.83 18.55 11.44 19.45 Q12.05 20.34 12.87 21.04 Q13.69 21.74 14.68 22.18 L14.87 22.27 Q15.86 22.71 16.93 22.85 Q18 23 19.07 22.85 Q20.14 22.71 21.13 22.27 L21.32 22.18 Q22.31 21.74 23.13 21.04 Q23.95 20.34 24.56 19.45 Q25.17 18.55 25.46 17.51 L25.57 17.1 Q25.97 15.65 25.98 14.14 L26.01 5.3" },
};
