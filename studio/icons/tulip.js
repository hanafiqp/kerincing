import { solid } from "./kit.js";
const C = { base: "#B26CF5", shade: "#9049D6", light: "#EBDCFF", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
// A tulip: a closed cup of three petals on a long stem with two blade leaves.
// The two outer petals open outward from their base, then close again.
const PETAL_L = "M23 26 C13 25.5 8.5 17 10 6.5 C17 8.5 22 14.5 23 26 Z";
const PETAL_R = "M25 26 C35 25.5 39.5 17 38 6.5 C31 8.5 26 14.5 25 26 Z";
const PETAL_C = "M24 27 C18.5 27 16.8 19.5 17.8 10 Q21.8 11.5 24 4.5 Q26.2 11.5 30.2 10 C31.2 19.5 29.5 27 24 27 Z";
const LEAF_L = "M24 44 C13.5 44 7.5 38.5 6.5 29.5 C16 30 23 35 24 44 Z";
const LEAF_R = "M24 44 C34.5 44 40.5 39.5 41.5 32 C32.5 32 25 36 24 44 Z";
export default {
  name: "tulip", label: "Tulip", group: "Garden", story: "Bud opens its petals, then closes", color: C.base, accent: C.leaf,
  face: { x: 24, y: 18.5, s: 0.9 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 24 V43.5" fill="none" stroke="${C.leafShade}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${LEAF_L}" fill="${C.leaf}"/><path d="${LEAF_R}" fill="${C.leafShade}"/>
  <g data-part="petalL"><path d="${PETAL_L}" fill="${C.shade}"/></g>
  <g data-part="petalR"><path d="${PETAL_R}" fill="${C.shade}"/></g>
  ${solid(PETAL_C, C, 0)}
  <path class="hl" d="M20 20 Q19 16 19.5 12" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/>
  <path class="dt" d="M20 41 Q15.5 34.5 10 32" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <rect x="22.8" y="24" width="2.4" height="19.5" rx="1.2"/><path d="${LEAF_L}"/><path d="${LEAF_R}"/>
  <g data-part="petalL"><path d="${PETAL_L}"/></g><g data-part="petalR"><path d="${PETAL_R}"/></g>
  <path class="gap" d="${PETAL_C}"/><path d="${PETAL_C}"/>`,
  line: `
  <path d="M24 27 V43.5"/><path class="s ac" d="${LEAF_L}"/><path class="s ac" d="${LEAF_R}"/>
  <g data-part="petalL"><path class="s" d="${PETAL_L}"/></g><g data-part="petalR"><path class="s" d="${PETAL_R}"/></g>
  <path class="s" d="${PETAL_C}"/>`,
  parts: { petalL: null, petalR: null },
  motion: [
    { verb: "open", sfx: "sparkle", part: "petalL", hinge: [23, 25.5], angle: -20, hold: 600, material: "soft", flop: 0.2 },
    { verb: "open", sfx: "none", part: "petalR", hinge: [25, 25.5], angle: 20, hold: 600, material: "soft", flop: 0.2 },
  ],
  pen: { 1: "M23.56 42.27 L19.01 39.36 Q14.9 36.73 11.38 33.34 L7.87 29.95", 2: "M24.52 42.12 L29.89 39.46 Q33.63 37.6 36.97 35.09 L40.32 32.59", 3: "M22.4 24.8 L19.35 21.26 Q16.29 17.71 14.31 13.48 L11.41 7.27", 4: "M25.6 24.8 L28.65 21.26 Q31.71 17.71 33.69 13.48 L36.59 7.27" },
};
