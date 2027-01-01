// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "modal-window-simple",
  label: "Modal window simple",
  group: "Layout",
  story: "Dialog pops up over the page",
  color: "#12AFCB",
  accent: "#FF6B6B",
  body: "ui",
  size: 1.1,
  simple: "modal-window",
  line: `<path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><g data-part="dialog"><path class="s lt" d="M18 15.5 H30 A4 4 0 0 1 34 19.5 V28.5 A4 4 0 0 1 30 32.5 H18 A4 4 0 0 1 14 28.5 V19.5 A4 4 0 0 1 18 15.5 Z"/></g>`,
  glyph: `<path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><g data-part="dialog"><path class="ko i" d="M18 15.5 H30 A4 4 0 0 1 34 19.5 V28.5 A4 4 0 0 1 30 32.5 H18 A4 4 0 0 1 14 28.5 V19.5 A4 4 0 0 1 18 15.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#12AFCB" stroke="#12AFCB"/><g data-part="dialog"><path d="M18 15.5 H30 A4 4 0 0 1 34 19.5 V28.5 A4 4 0 0 1 30 32.5 H18 A4 4 0 0 1 14 28.5 V19.5 A4 4 0 0 1 18 15.5 Z" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {dialog: null},
  motion: [{verb: "pop", part: "dialog", scale: 0.3, sfx: "pop"}],
};
