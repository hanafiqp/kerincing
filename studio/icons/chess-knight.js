import { solid, gloss } from "./kit.js";
const C = { base: "#4C8DFF", shade: "#2F6AD9", light: "#DCE8FF" };
// The knight piece in profile, facing left: a horse head on a collar and a round base.
const HEAD = "M32.5 33.5 C35.8 25 35.2 14.5 28.6 8.6 L29.2 3.8 L24.6 7.6 C19 8.2 13.5 12.6 10.6 18 C9 21.2 10.8 24.8 14 24.2 L19.4 22.6 C20.6 26.2 17.4 29.6 16 33.5 Z";
const COLLAR = "M15.5 32 H32.5 A2 2 0 0 1 34.5 34 V37 H13.5 V34 A2 2 0 0 1 15.5 32 Z";
const BASE = "M12.5 36.5 H35.5 A3 3 0 0 1 38.5 39.5 V40.5 A2.5 2.5 0 0 1 36 43 H12 A2.5 2.5 0 0 1 9.5 40.5 V39.5 A3 3 0 0 1 12.5 36.5 Z";
const MANE = "M30.5 11.5 C33 17 33.2 24 31 31";
export default {
  name: "chess-knight", label: "Chess knight", group: "Games & toys", story: "Knight rears up, neighs, clops down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="knight">${solid(HEAD, C, 1.4)}
    <path class="dt" d="${MANE}" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <path class="hl" d="M21 10.8 C17.5 12.4 15 14.6 13.4 17.2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <circle class="dt" cx="12.6" cy="20.6" r="1" fill="${C.shade}"/>
    <g data-part="eye"><circle cx="21.5" cy="14.5" r="1.8" fill="#1B2340"/></g>
    ${solid(COLLAR, { base: C.shade, shade: C.shade }, 0)}
    ${solid(BASE, C, 1.4)}${gloss(14, 38.4, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="knight"><path d="${HEAD}"/><g data-part="eye"><circle class="ko" cx="21.5" cy="14.5" r="1.8"/></g>
    <path class="gap" d="${COLLAR}"/><path d="${COLLAR}"/><path class="gap" d="${BASE}"/><path d="${BASE}"/></g>`,
  line: `
  <g data-part="knight"><path class="s" d="${HEAD}"/><g data-part="eye"><circle class="dot" cx="21.5" cy="14.5" r="1.4"/></g>
    <path class="s" d="${COLLAR}"/><path class="s" d="${BASE}"/></g>`,
  parts: { knight: null, eye: "knight" },
  // A rigid piece rears on the heel of its base (back right corner), then thuds down; the eye pops wide as it neighs.
  motion: [
    { verb: "open", part: "knight", hinge: [38.5, 43], angle: 12, hold: 300, material: "hard" },
    { verb: "pop", part: "eye", scale: 1.6, tone: "none", sfx: "neigh", delay: 60 },
  ],
  pen: { 0: [18.2, 6.9], 2: "M33.2 34.5 L14.8 34.5", 3: "M37.2 39.75 L10.8 39.75" },
};
