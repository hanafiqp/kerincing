// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "puzzle-piece-simple",
  label: "Puzzle piece simple",
  group: "Games & toys",
  story: "Slides out and back",
  color: "#2DBE7E",
  accent: "#FFB020",
  simple: "puzzle-piece",
  line: `<g data-part="pieceL"><path class="s" d="M9.5 14 H15.5 A5.2 5.2 0 1 1 24.5 14 H30.5 A3.5 3.5 0 0 1 34 17.5 V23.5 A5.2 5.2 0 1 1 34 32.5 V38.5 A3.5 3.5 0 0 1 30.5 42 H24.5 A5.2 5.2 0 1 0 15.5 42 H9.5 A3.5 3.5 0 0 1 6 38.5 V32.5 A5.2 5.2 0 1 0 6 23.5 V17.5 A3.5 3.5 0 0 1 9.5 14 Z"/></g>`,
  glyph: `<g data-part="pieceL"><path class="b" d="M9.5 14 H15.5 A5.2 5.2 0 1 1 24.5 14 H30.5 A3.5 3.5 0 0 1 34 17.5 V23.5 A5.2 5.2 0 1 1 34 32.5 V38.5 A3.5 3.5 0 0 1 30.5 42 H24.5 A5.2 5.2 0 1 0 15.5 42 H9.5 A3.5 3.5 0 0 1 6 38.5 V32.5 A5.2 5.2 0 1 0 6 23.5 V17.5 A3.5 3.5 0 0 1 9.5 14 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pieceL"><path d="M9.5 14 H15.5 A5.2 5.2 0 1 1 24.5 14 H30.5 A3.5 3.5 0 0 1 34 17.5 V23.5 A5.2 5.2 0 1 1 34 32.5 V38.5 A3.5 3.5 0 0 1 30.5 42 H24.5 A5.2 5.2 0 1 0 15.5 42 H9.5 A3.5 3.5 0 0 1 6 38.5 V32.5 A5.2 5.2 0 1 0 6 23.5 V17.5 A3.5 3.5 0 0 1 9.5 14 Z" fill="#2DBE7E" stroke="#2DBE7E"/></g></g></svg>`,
  parts: {pieceL: null},
  motion: [{verb: "slide", part: "pieceL", by: [3, -3], material: "switch", hold: 380}],
};
