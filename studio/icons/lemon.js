import { solid } from "./kit.js";
const C = { base: "#FFD43B", shade: "#E0AE10", light: "#FFF6C8", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A lemon lying on its side, a nub at each end and a leaf at the stem end.
// Long side spans x 4.4..43.6. It tips its right nub down and juice drips straight down from it.
const LEMON = "M 4.4 22 Q 6.64 19.76 8.99 18.64 C 11.68 11.36 18.96 8.56 24 8.56 C 29.04 8.56 36.32 11.36 39.01 18.64 Q 41.36 19.76 43.6 22 Q 41.36 24.24 39.01 25.36 C 36.32 32.64 29.04 35.44 24 35.44 C 18.96 35.44 11.68 32.64 8.99 25.36 Q 6.64 24.24 4.4 22 Z";
const LEAF = "M 10 16.4 Q 8.32 6.88 17.84 2.96 Q 20.64 11.92 10 16.4 Z";
const drop = (x, y, h) => `M${x} ${y} Q${x + 2} ${y + h * 0.5} ${x + 2} ${y + h - 2} A2 2 0 0 1 ${x - 2} ${y + h - 2} Q${x - 2} ${y + h * 0.5} ${x} ${y} Z`;
const DROPS = `${drop(40, 34, 5)} ${drop(40, 39.5, 4.5)}`;
export default {
  name: "lemon", label: "Lemon", group: "Fruits & vegetables", story: "Lemon tips over, juice drips out", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="juice" d="${DROPS}" fill="${C.shade}" opacity="0"/>
  <g data-part="lemon">
    <path d="M11.7 15.8 L9.5 11.9" fill="none" stroke="${C.leafShade}" stroke-width="2" stroke-linecap="round"/>
    <path d="${LEAF}" fill="${C.leaf}"/>
    ${solid(LEMON, C, 1.6)}
    <g class="dt" fill="${C.shade}"><circle cx="18.5" cy="27.5" r=".9"/><circle cx="29.5" cy="15.5" r=".9"/><circle cx="33" cy="26.5" r=".9"/></g>
    <path class="hl" d="M14.5 21 C15.5 17 18.5 14 23 13.5" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path data-part="juice" d="${DROPS}" opacity="0"/>
  <g data-part="lemon"><path d="${LEAF}"/><path class="gap" d="${LEMON}"/><path d="${LEMON}"/>
    <path class="ko dt" d="M14.1 21.4 C15.1 16.4 18.6 13.2 23 12.5 L23.2 14.5 C19.6 15.1 17 17.5 16.1 21.6 Z"/></g>`,
  line: `
  <path data-part="juice" class="s" d="${DROPS}" opacity="0"/>
  <g data-part="lemon"><path class="s ac" d="${LEAF}"/><path class="s" d="${LEMON}"/><path d="M15 21 C16 17.5 18.6 15.2 22.5 14.6"/></g>`,
  parts: { juice: null, lemon: null },
  motion: [{ verb: "pour", sfx: "water", part: "lemon", pivot: [24, 22], angle: 35, hold: 650, stream: "juice" }],
  pen: { 2: [35, 7] },
};
