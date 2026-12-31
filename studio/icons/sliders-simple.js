// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sliders-simple",
  label: "Sliders simple",
  group: "Basics",
  story: "Slides out and back",
  color: "#5865F2",
  accent: "#FFC83D",
  body: "ui",
  size: 0.9,
  simple: "sliders",
  line: `<g data-part="knob2"><path class="s" d="M25 33 A6 6 0 0 1 19 39 A6 6 0 0 1 13 33 A6 6 0 0 1 19 27 A6 6 0 0 1 25 33 Z"/><path d="M6 33h7 M25 33h17"/></g><g data-part="knob1"><path class="s" d="M35 15 A6 6 0 0 1 29 21 A6 6 0 0 1 23 15 A6 6 0 0 1 29 9 A6 6 0 0 1 35 15 Z"/><path d="M6 15h17 M35 15h7"/></g>`,
  glyph: `<g data-part="knob2"><path class="b" d="M25 33 A6 6 0 0 1 19 39 A6 6 0 0 1 13 33 A6 6 0 0 1 19 27 A6 6 0 0 1 25 33 Z"/><path class="i" d="M6 33h7"/><path class="i" d="M25 33h17"/></g><g data-part="knob1"><path class="b" d="M35 15 A6 6 0 0 1 29 21 A6 6 0 0 1 23 15 A6 6 0 0 1 29 9 A6 6 0 0 1 35 15 Z"/><path class="i" d="M6 15h17"/><path class="i" d="M35 15h7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="knob2"><path d="M25 33 A6 6 0 0 1 19 39 A6 6 0 0 1 13 33 A6 6 0 0 1 19 27 A6 6 0 0 1 25 33 Z" fill="#5865F2" stroke="#5865F2"/><path d="M6 33h7" fill="none" stroke="#5865F2"/><path d="M25 33h17" fill="none" stroke="#5865F2"/></g><g data-part="knob1"><path d="M35 15 A6 6 0 0 1 29 21 A6 6 0 0 1 23 15 A6 6 0 0 1 29 9 A6 6 0 0 1 35 15 Z" fill="#5865F2" stroke="#5865F2"/><path d="M6 15h17" fill="none" stroke="#5865F2"/><path d="M35 15h7" fill="none" stroke="#5865F2"/></g></g></svg>`,
  parts: {knob2: null, knob1: null},
  motion: [{verb: "slide", part: "knob1", by: [-2.4, 0], hold: 120, sfx: "tune"}, {verb: "slide", part: "knob2", by: [2.4, 0], hold: 120, delay: 110, material: "switch", sfx: "none"}],
};
