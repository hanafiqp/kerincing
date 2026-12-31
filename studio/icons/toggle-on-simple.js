// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toggle-on-simple",
  label: "Toggle on simple",
  group: "Form controls",
  story: "Slides out and back",
  color: "#2FBF71",
  body: "ui",
  size: 0.6,
  simple: "toggle-on",
  line: `<path class="s" d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z"/><g data-part="knob"><circle class="pt" cx="32" cy="24" r="6.7"/></g>`,
  glyph: `<path class="b" d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z"/><g data-part="knob"><circle class="ko pt" cx="32" cy="24" r="6.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12 H32 A12 12 0 0 1 44 24 V24 A12 12 0 0 1 32 36 H16 A12 12 0 0 1 4 24 V24 A12 12 0 0 1 16 12 Z" fill="#2FBF71" stroke="#2FBF71"/><g data-part="knob"><circle cx="32" cy="24" r="6.7" fill="#fff"/></g></g></svg>`,
  parts: {knob: null},
  motion: [{verb: "slide", part: "knob", by: [-16, 0], hold: 480, material: "switch", sfx: "stepup"}],
};
