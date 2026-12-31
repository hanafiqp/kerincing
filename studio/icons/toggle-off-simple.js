// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toggle-off-simple",
  label: "Toggle off simple",
  group: "Form controls",
  story: "Slides out and back",
  color: "#FF6B6B",
  body: "ui",
  size: 0.75,
  simple: "toggle-off",
  line: `<path class="s" d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z"/><g data-part="knob"><path class="s lt" d="M20.8 24 A4.8 4.8 0 0 1 16 28.8 A4.8 4.8 0 0 1 11.2 24 A4.8 4.8 0 0 1 16 19.2 A4.8 4.8 0 0 1 20.8 24 Z"/></g>`,
  glyph: `<path class="b" d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z"/><g data-part="knob"><path class="ko i" d="M20.8 24 A4.8 4.8 0 0 1 16 28.8 A4.8 4.8 0 0 1 11.2 24 A4.8 4.8 0 0 1 16 19.2 A4.8 4.8 0 0 1 20.8 24 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z" fill="#FF6B6B" stroke="#FF6B6B"/><g data-part="knob"><path d="M20.8 24 A4.8 4.8 0 0 1 16 28.8 A4.8 4.8 0 0 1 11.2 24 A4.8 4.8 0 0 1 16 19.2 A4.8 4.8 0 0 1 20.8 24 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {knob: null},
  motion: [{verb: "slide", part: "knob", by: [16, 0], hold: 480, material: "switch", sfx: "stepdown"}],
};
