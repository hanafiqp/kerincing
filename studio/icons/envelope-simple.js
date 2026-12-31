// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "envelope-simple",
  label: "Envelope simple",
  group: "Office & tech",
  story: "Flap folds back, letter slides up",
  color: "#4C8DFF",
  simple: "envelope",
  line: `<path class="s" d="M12 9 H36 A7 7 0 0 1 43 16 V32 A7 7 0 0 1 36 39 H12 A7 7 0 0 1 5 32 V16 A7 7 0 0 1 12 9 Z"/><g data-part="flap"><path d="M7 14.5 21.2 25a4.7 4.7 0 0 0 5.6 0L41 14.5"/></g>`,
  glyph: `<path class="b" d="M12 9 H36 A7 7 0 0 1 43 16 V32 A7 7 0 0 1 36 39 H12 A7 7 0 0 1 5 32 V16 A7 7 0 0 1 12 9 Z"/><g data-part="flap"><path class="ko i" d="M7 14.5 21.2 25a4.7 4.7 0 0 0 5.6 0L41 14.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9 H36 A7 7 0 0 1 43 16 V32 A7 7 0 0 1 36 39 H12 A7 7 0 0 1 5 32 V16 A7 7 0 0 1 12 9 Z" fill="#4C8DFF" stroke="#4C8DFF"/><g data-part="flap"><path d="M7 14.5 21.2 25a4.7 4.7 0 0 0 5.6 0L41 14.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {flap: null},
  motion: [{verb: "open", part: "flap", hinge: [24, 14.5], mode: "fold", fold: 0.45, hold: 260, material: "paper"}],
};
