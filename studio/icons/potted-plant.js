import { solid } from "./kit.js";
const C = { base: "#E9774A", shade: "#C2562D", light: "#FFE1D3", leaf: "#4CBF5A", leafShade: "#2F9A3F" };
// A house plant in a terracotta pot: two leaves leaning out to the sides and a tall one in the middle.
const LEAF_L = "M22.5 28 C14 29.5 7 22.5 5.5 13.5 C14 13.5 21 18.5 22.5 28 Z";
const LEAF_R = "M25.5 28 C34 29.5 41 22.5 42.5 13.5 C34 13.5 27 18.5 25.5 28 Z";
const LEAF_C = "M24 28.5 C17.5 23 17.5 11 24 4.5 C30.5 11 30.5 23 24 28.5 Z";
const RIM = "M12 27.5 H36 A2 2 0 0 1 38 29.5 V31 A2 2 0 0 1 36 33 H12 A2 2 0 0 1 10 31 V29.5 A2 2 0 0 1 12 27.5 Z";
const POT = "M13 33 H35 L32.9 41.7 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15.1 41.7 Z";
export default {
  name: "potted-plant", label: "Potted plant", group: "Garden", story: "Side leaves stretch out, middle leaf shoots up", color: C.base, accent: C.leaf,
  face: { x: 24, y: 37.5, s: 0.8 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="leafL"><path d="${LEAF_L}" fill="${C.leafShade}"/>
    <path class="dt" d="M20.5 26 Q14 21 9 16" fill="none" stroke="${C.leaf}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="leafR"><path d="${LEAF_R}" fill="${C.leafShade}"/>
    <path class="dt" d="M27.5 26 Q34 21 39 16" fill="none" stroke="${C.leaf}" stroke-width="1.2" stroke-linecap="round"/></g>
  <g data-part="leafC"><path d="${LEAF_C}" fill="${C.leaf}"/>
    <path class="dt" d="M24 26 V10" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/></g>
  ${solid(POT, C, 0)}
  ${solid(RIM, C, 1.2)}
  <rect class="hl" x="17" y="35" width="1.8" height="6" rx=".9" fill="#fff" opacity=".35"/>
</svg>`,
  glyph: `
  <g data-part="leafL"><path d="${LEAF_L}"/></g><g data-part="leafR"><path d="${LEAF_R}"/></g>
  <g data-part="leafC"><path class="gap" d="${LEAF_C}"/><path d="${LEAF_C}"/></g>
  <path class="gap" d="${POT}"/><path d="${POT}"/><path class="gap" d="${RIM}"/><path d="${RIM}"/>`,
  line: `
  <g data-part="leafL"><path class="s ac" d="${LEAF_L}"/></g><g data-part="leafR"><path class="s ac" d="${LEAF_R}"/></g>
  <g data-part="leafC"><path class="s ac" d="${LEAF_C}"/></g>
  <path class="s" d="${POT}"/><path class="s" d="${RIM}"/>`,
  parts: { leafL: null, leafR: null, leafC: null },
  motion: [
    { verb: "open", sfx: "rustle", part: "leafL", hinge: [22.5, 28], angle: -14, hold: 420, material: "soft" },
    { verb: "open", sfx: "none", part: "leafR", hinge: [25.5, 28], angle: 14, hold: 420, material: "soft" },
    { verb: "pop", part: "leafC", scale: 1.22, origin: "50% 100%", tone: "none", delay: 160 },
  ],
  pen: { 0: [26.6, 6.2], 1: [16.4, 6.2] },
};
