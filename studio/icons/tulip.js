import { solid } from "./kit.js";
const C = { base: "#FF5E7A", shade: "#DB3D5A", light: "#FFDCE3", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
// A tulip: a closed cup of three petals on a long stem with two blade leaves.
// The two outer petals open outward from their base, then close again.
const PETAL_L = "M22.5 24 C14.5 23 11 15.5 12.5 7.5 C18.5 9 22.5 14 22.5 24 Z";
const PETAL_R = "M25.5 24 C33.5 23 37 15.5 35.5 7.5 C29.5 9 25.5 14 25.5 24 Z";
const PETAL_C = "M24 25 C18 25 16 19.5 17 9.5 Q21 11 24 5.5 Q27 11 31 9.5 C32 19.5 30 25 24 25 Z";
const LEAF_L = "M23 44 C14 43 9.5 35 11 25.5 C18 28.5 22.5 34.5 23 44 Z";
const LEAF_R = "M25 44 C33 42.5 37 36 36.5 29.5 C30.5 31.5 25.5 36.5 25 44 Z";
export default {
  name: "tulip", label: "Tulip", group: "Garden", story: "Bud opens its petals, then closes", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 24 V43.5" fill="none" stroke="${C.leafShade}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="${LEAF_L}" fill="${C.leaf}"/><path d="${LEAF_R}" fill="${C.leafShade}"/>
  <g data-part="petalL"><path d="${PETAL_L}" fill="${C.shade}"/></g>
  <g data-part="petalR"><path d="${PETAL_R}" fill="${C.shade}"/></g>
  ${solid(PETAL_C, C, 0)}
  <path class="hl" d="M20 20 Q19 16 19.5 12" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/>
  <path class="dt" d="M14.5 39 Q14 33 13.5 29" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <rect x="22.8" y="24" width="2.4" height="19.5" rx="1.2"/><path d="${LEAF_L}"/><path d="${LEAF_R}"/>
  <g data-part="petalL"><path d="${PETAL_L}"/></g><g data-part="petalR"><path d="${PETAL_R}"/></g>
  <path class="gap" d="${PETAL_C}"/><path d="${PETAL_C}"/>`,
  line: `
  <path d="M24 25 V43.5"/><path class="s ac" d="${LEAF_L}"/><path class="s ac" d="${LEAF_R}"/>
  <g data-part="petalL"><path class="s" d="${PETAL_L}"/></g><g data-part="petalR"><path class="s" d="${PETAL_R}"/></g>
  <path class="s" d="${PETAL_C}"/>`,
  parts: { petalL: null, petalR: null },
  motion: [
    { verb: "open", sfx: "sparkle", part: "petalL", hinge: [22.5, 23.5], angle: -24, hold: 600, material: "soft", flop: 0.2 },
    { verb: "open", sfx: "none", part: "petalR", hinge: [25.5, 23.5], angle: 24, hold: 600, material: "soft", flop: 0.2 },
  ],
};
