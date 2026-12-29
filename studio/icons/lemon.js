import { solid } from "./kit.js";
const C = { base: "#FFD43B", shade: "#E0AE10", light: "#FFF6C8", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A lemon lying on its side, a nub at each end and a leaf at the stem end.
// It tips its right nub down and juice drips straight down from it.
const LEMON = "M4.5 22 Q6.5 20 8.6 19 C11 12.5 17.5 10 22 10 C26.5 10 33 12.5 35.4 19 Q37.5 20 39.5 22 Q37.5 24 35.4 25 C33 31.5 26.5 34 22 34 C17.5 34 11 31.5 8.6 25 Q6.5 24 4.5 22 Z";
const LEAF = "M9.5 17 Q8 8.5 16.5 5 Q19 13 9.5 17 Z";
const drop = (x, y, h) => `M${x} ${y} Q${x + 2} ${y + h * 0.5} ${x + 2} ${y + h - 2} A2 2 0 0 1 ${x - 2} ${y + h - 2} Q${x - 2} ${y + h * 0.5} ${x} ${y} Z`;
const DROPS = `${drop(36, 34, 5)} ${drop(36, 39.5, 5)}`;
export default {
  name: "lemon", label: "Lemon", group: "Fruits & vegetables", story: "Lemon tips over, juice drips out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="juice" d="${DROPS}" fill="${C.shade}" opacity="0"/>
  <g data-part="lemon">
    <path d="M10 16.5 L8 13" fill="none" stroke="${C.leafShade}" stroke-width="2" stroke-linecap="round"/>
    <path d="${LEAF}" fill="${C.leaf}"/>
    ${solid(LEMON, C, 1.6)}
    <g class="dt" fill="${C.shade}"><circle cx="17" cy="27" r=".9"/><circle cx="27" cy="16" r=".9"/><circle cx="30" cy="26" r=".9"/></g>
    <path class="hl" d="M13 21 C14 17 17 14.5 21 14" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path data-part="juice" d="${DROPS}" opacity="0"/>
  <g data-part="lemon"><path d="${LEAF}"/><path class="gap" d="${LEMON}"/><path d="${LEMON}"/>
    <path class="ko dt" d="M12.6 21.4 C13.6 16.6 17 13.6 21 13 L21.2 15 C18 15.5 15.4 17.7 14.6 21.6 Z"/></g>`,
  line: `
  <path data-part="juice" class="s" d="${DROPS}" opacity="0"/>
  <g data-part="lemon"><path class="s lt" d="${LEAF}"/><path class="s" d="${LEMON}"/><path d="M13.5 21 C14.5 17.5 17 15.5 20.5 15"/></g>`,
  parts: { juice: null, lemon: null },
  motion: [{ verb: "pour", sfx: "water", part: "lemon", pivot: [22, 22], angle: 35, hold: 650, stream: "juice" }],
};
