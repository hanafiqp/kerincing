import { solid } from "./kit.js";
const C = { base: "#6DBE45", shade: "#4C9A2B", light: "#F4F7C2", flesh: "#E7F0A0", pit: "#B07040", pitShade: "#8A5228" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// An avocado cut in half: pear-shaped skin, pale flesh, a round pit in a hollow. The pit lifts out and drops back.
const SKIN = "M24 4 C30 4 32.5 10 34 16 C35.5 22 40 26 40 33 C40 40 33 44 24 44 C15 44 8 40 8 33 C8 26 12.5 22 14 16 C15.5 10 18 4 24 4 Z";
const FLESH = "M24 7.8 C28.2 7.8 30 12 31.2 17 C32.6 23 36.4 26.8 36.4 33 C36.4 38.2 31.5 40.6 24 40.6 C16.5 40.6 11.6 38.2 11.6 33 C11.6 26.8 15.4 23 16.8 17 C18 12 19.8 7.8 24 7.8 Z";
const PIT = disc(24, 30.5, 6.5);
export default {
  name: "avocado", label: "Avocado", group: "Fruits & vegetables", story: "Pit pops out of the avocado half", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SKIN, C, 1.6)}<path d="${FLESH}" fill="${C.flesh}"/>
  <path d="${disc(24, 31, 6.8)}" fill="${C.shade}" opacity=".35"/>
  <g data-part="pit">${solid(PIT, { base: C.pit, shade: C.pitShade }, 1)}<circle cx="21.5" cy="28" r="1.6" fill="#fff" opacity=".45"/></g>
</svg>`,
  glyph: `
  <path d="${SKIN}"/><path class="ko" d="${FLESH}"/>
  <g data-part="pit"><path d="${PIT}"/><circle class="ko dt" cx="21.5" cy="28" r="1.6"/></g>`,
  line: `
  <path class="s" d="${SKIN}"/><path class="s lt" d="${FLESH}"/>
  <path d="${disc(24, 30.5, 6)}"/>
  <g data-part="pit"><path class="s" d="${PIT}"/></g>`,
  parts: { pit: null },
  motion: [{ verb: "slide", sfx: "pop", part: "pit", by: [0, -7], hold: 260, material: "none" }],
  pen: { 0: [12.2, 7.4], 1: 0 },
};
