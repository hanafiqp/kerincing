// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-list-simple",
  label: "List layout simple",
  group: "Layout",
  story: "Folds and springs back",
  color: "#FF8A3D",
  accent: "#22C1A6",
  body: "ui",
  size: 0.7,
  simple: "layout-list",
  line: `<path class="s" d="M9.5 7 H15 A4 4 0 0 1 19 11 V16.5 A4 4 0 0 1 15 20.5 H9.5 A4 4 0 0 1 5.5 16.5 V11 A4 4 0 0 1 9.5 7 Z"/><path class="s" d="M9.5 27.5 H15 A4 4 0 0 1 19 31.5 V37 A4 4 0 0 1 15 41 H9.5 A4 4 0 0 1 5.5 37 V31.5 A4 4 0 0 1 9.5 27.5 Z"/><g data-part="row1"><path d="M27 9.5 H43 M27 18 H37"/></g><g data-part="row2"><path d="M27 30 H43 M27 38.5 H37"/></g>`,
  glyph: `<path class="b" d="M9.5 7 H15 A4 4 0 0 1 19 11 V16.5 A4 4 0 0 1 15 20.5 H9.5 A4 4 0 0 1 5.5 16.5 V11 A4 4 0 0 1 9.5 7 Z"/><path class="b" d="M9.5 27.5 H15 A4 4 0 0 1 19 31.5 V37 A4 4 0 0 1 15 41 H9.5 A4 4 0 0 1 5.5 37 V31.5 A4 4 0 0 1 9.5 27.5 Z"/><g data-part="row1"><path class="i" d="M27 9.5 H43"/><path class="i" d="M27 18 H37"/></g><g data-part="row2"><path class="i" d="M27 30 H43"/><path class="i" d="M27 38.5 H37"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 7 H15 A4 4 0 0 1 19 11 V16.5 A4 4 0 0 1 15 20.5 H9.5 A4 4 0 0 1 5.5 16.5 V11 A4 4 0 0 1 9.5 7 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M9.5 27.5 H15 A4 4 0 0 1 19 31.5 V37 A4 4 0 0 1 15 41 H9.5 A4 4 0 0 1 5.5 37 V31.5 A4 4 0 0 1 9.5 27.5 Z" fill="#FF8A3D" stroke="#FF8A3D"/><g data-part="row1"><path d="M27 9.5 H43" fill="none" stroke="#FF8A3D"/><path d="M27 18 H37" fill="none" stroke="#FF8A3D"/></g><g data-part="row2"><path d="M27 30 H43" fill="none" stroke="#FF8A3D"/><path d="M27 38.5 H37" fill="none" stroke="#FF8A3D"/></g></g></svg>`,
  parts: {row1: null, row2: null},
  motion: [{verb: "open", part: "row1", hinge: [25.1, 14], mode: "fold", axis: "x", fold: 0.3, hold: 60, sfx: "rows"}, {verb: "open", part: "row2", hinge: [25.1, 34], mode: "fold", axis: "x", fold: 0.3, hold: 60, delay: 110, sfx: "none"}],
};
