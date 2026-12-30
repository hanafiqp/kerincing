import { solid } from "./kit.js";
const C = { base: "#F97316", shade: "#C9560A", light: "#FFE3CC", steel: "#C3CEDB", steelShade: "#8F9DB0" };
// A modern house key: a colored rubber head with a ring hole, and a steel blade cut with teeth.
// It slides into the lock, turns on its long axis (seen edge-on), clacks, turns back and comes out.
const HEAD = "M9 13 H16 A4 4 0 0 1 20 17 V31 A4 4 0 0 1 16 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z";
const BLADE = "M18 19.5 H40 A1.6 1.6 0 0 1 41.3 20.2 L43.6 23.4 A1.3 1.3 0 0 1 43.4 25.1 L41.6 27 H38.2 L36.4 29.6 H33.4 L31.6 27 H29.4 L27.6 29.6 H24.6 L22.8 27 H18 Z";
export default {
  name: "key", label: "Key", group: "Security", story: "Key slides in, turns, clacks", color: C.base, accent: C.steel,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="key"><g data-part="turn">
    ${solid(BLADE, { base: C.steel, shade: C.steelShade }, 1.2)}
    <rect class="dt" x="22" y="22.4" width="16" height="1.8" rx=".9" fill="${C.steelShade}"/>
    ${solid(HEAD, C, 1.6)}
    <circle cx="9.5" cy="24" r="2.6" fill="${C.shade}"/>
    <rect class="hl" x="12.5" y="15.5" width="4" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g></g>
</svg>`,
  glyph: `
  <g data-part="key"><g data-part="turn"><path d="${BLADE}"/><path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="9.5" cy="24" r="2.6"/></g></g>`,
  line: `
  <g data-part="key"><g data-part="turn"><path class="s ac" d="${BLADE}"/><path class="dt" d="M23 23.3 H37"/>
    <path class="s" d="${HEAD}"/><circle class="dot" cx="9.5" cy="24" r="2"/></g></g>`,
  parts: { key: null, turn: "key" },
  motion: [
    { verb: "slide", part: "key", by: [3, 0], hold: 950, material: "switch" },
    { verb: "open", sfx: "shutter", part: "turn", hinge: [24, 24], mode: "fold", fold: 0.45, hold: 280, delay: 150 },
  ],
  pen: { 0: "M19.3 23.25 L21.57 23.25 L29.89 23.25 L31.08 23.25 L38.81 23.25 L42.53 23.25", 2: [2, 5.6] },
};
