import { solid } from "./kit.js";
const C = { base: "#F2484B", shade: "#C92F33", light: "#FFF1E0", stalk: "#FFF1E0", stalkShade: "#E3CBB0" };
// A toadstool: a round red cap with three cream spots on a short, stout stalk. The cap bounces up on its stalk.
const CAP = "M5 24 C5 12.5 13.5 5 24 5 C34.5 5 43 12.5 43 24 A3 3 0 0 1 40 27 H8 A3 3 0 0 1 5 24 Z";
const STALK = "M17.5 25 H30.5 L32 40 A4 4 0 0 1 28 44 H20 A4 4 0 0 1 16 40 Z";
const SPOTS = [[15, 16, 3.4], [27.5, 11.5, 3], [33.5, 20, 2.6]];
export default {
  name: "mushroom", label: "Mushroom", group: "Fruits & vegetables", story: "Mushroom cap bounces up, boing", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(STALK, { base: C.stalk, shade: C.stalkShade }, 1.2)}
  <path class="dt" d="M20.5 31 V38" fill="none" stroke="${C.stalkShade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="cap">${solid(CAP, C, 1.6)}
    ${SPOTS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}"/>`).join("")}
    <circle class="dt" cx="21" cy="21.5" r="1.6" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${STALK}"/>
  <g data-part="cap"><path class="gap" d="${CAP}"/><path d="${CAP}"/>
    ${SPOTS.map(([x, y, r]) => `<circle class="ko" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
  line: `
  <path class="s lt" d="${STALK}"/>
  <g data-part="cap"><path class="s" d="${CAP}"/>
    ${SPOTS.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
  parts: { cap: null },
  motion: [{ verb: "pop", sfx: "boing", part: "cap", scale: 1.16, origin: "50% 100%", beats: 2, gap: 60 }],
  pen: { 1: [44.6, 7.1] },
};
