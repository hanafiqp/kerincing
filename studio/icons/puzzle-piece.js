import { gloss } from "./kit.js";
const C = { base: "#2DBE7E", shade: "#1C9660", light: "#D3F5E4", piece: "#FFB020", pieceShade: "#D98C00" };
// Two jigsaw pieces locked together: the left piece's side knob sits in the right piece's socket.
// Both knob and socket use the same arc, so their edges meet exactly.
const LEFT = "M7 12 H11 V11.4 A4.2 4.2 0 1 1 17 11.4 V12 H23 V20 H23.6 A4.2 4.2 0 1 1 23.6 26 H23 V34 H7 A2 2 0 0 1 5 32 V14 A2 2 0 0 1 7 12 Z";
const RIGHT = "M23 12 H39 A2 2 0 0 1 41 14 V32 A2 2 0 0 1 39 34 H35 V34.6 A4.2 4.2 0 1 1 29 34.6 V34 H23 V26 H23.6 A4.2 4.2 0 1 0 23.6 20 H23 Z";
const sh = (d, fill) => `<path class="sh" d="${d}" fill="${fill}" transform="translate(0 1.6)"/>`;
export default {
  name: "puzzle-piece", label: "Puzzle piece", group: "Games & toys", story: "Piece pops out, snaps back in", color: C.base, accent: C.piece,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pieceR">${sh(RIGHT, C.pieceShade)}<path d="${RIGHT}" fill="${C.piece}"/>${gloss(28, 14.4, 9)}</g>
  <g data-part="pieceL">${sh(LEFT, C.shade)}<path d="${LEFT}" fill="${C.base}"/>${gloss(8, 14.4, 8)}</g>
</svg>`,
  glyph: `
  <g data-part="pieceR"><path d="${RIGHT}"/></g>
  <g data-part="pieceL"><path class="gap" d="${LEFT}"/><path d="${LEFT}"/></g>`,
  line: `
  <g data-part="pieceR"><path class="s ac" d="${RIGHT}"/></g>
  <g data-part="pieceL"><path class="s" d="${LEFT}"/></g>`,
  parts: { pieceR: null, pieceL: null },
  // Snap slide: the right piece flicks up and out, hangs, and springs back into the socket with a click;
  // the left piece bumps as they lock, with a pop.
  motion: [
    { verb: "slide", part: "pieceR", by: [6, -5], material: "switch", hold: 380 },
    { verb: "pop", part: "pieceL", scale: 1.07, delay: 560, tone: "pop" },
  ],
  pen: { 0: [21.2, 7.4], 1: [95.6, 7.4] },
};
