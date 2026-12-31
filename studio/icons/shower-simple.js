// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shower-simple",
  label: "Shower simple",
  group: "Room",
  story: "Lights up, then slides out and back",
  color: "#3C8CE7",
  accent: "#4fb3ee",
  simple: "shower",
  line: `<path class="s" d="M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z"/><path d="M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5"/><g data-part="water"><path d="M19.5 34 V42 M28 34 V42 M36.5 34 V42"/></g>`,
  glyph: `<path class="b" d="M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z"/><path class="i" d="M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5"/><g data-part="water"><path class="i" d="M19.5 34 V42"/><path class="i" d="M28 34 V42"/><path class="i" d="M36.5 34 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 26 A12.5 12.5 0 0 1 40.5 26 Z" fill="#3C8CE7" stroke="#3C8CE7"/><path d="M7.5 43 V13.5 A8.5 8.5 0 0 1 16 5 H19.5 A8.5 8.5 0 0 1 28 13.5" fill="none" stroke="#3C8CE7"/><g data-part="water"><path d="M19.5 34 V42" fill="none" stroke="#3C8CE7"/><path d="M28 34 V42" fill="none" stroke="#3C8CE7"/><path d="M36.5 34 V42" fill="none" stroke="#3C8CE7"/></g></g></svg>`,
  parts: {water: null},
  motion: [{verb: "light", glow: "water", hold: 850, tone: "none", sfx: "water"}, {verb: "slide", part: "water", by: [0, 2], hold: 650, material: "none"}],
};
