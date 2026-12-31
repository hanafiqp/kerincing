// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-rows-simple",
  label: "Rows simple",
  group: "Layout",
  story: "Top row grows and pushes the others down",
  color: "#1FB6E8",
  accent: "#FF8FB1",
  body: "ui",
  size: 0.65,
  simple: "layout-rows",
  line: `<g data-part="two"><path class="s" d="M5 18.33 H43 V29.67 H5 V18.33 Z"/></g><g data-part="three"><path class="s" d="M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z"/></g><g data-part="one"><path class="s" d="M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z"/></g>`,
  glyph: `<g data-part="two"><path class="b" d="M5 18.33 H43 V29.67 H5 V18.33 Z"/></g><g data-part="three"><path class="gap b" d="M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z"/><path class="b" d="M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z"/></g><g data-part="one"><path class="gap b" d="M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z"/><path class="b" d="M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="two"><path d="M5 18.33 H43 V29.67 H5 V18.33 Z" fill="#1FB6E8" stroke="#1FB6E8"/></g><g data-part="three"><path d="M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M5 29.67 H43 V36 A5 5 0 0 1 38 41 H10 A5 5 0 0 1 5 36 V29.67 Z" fill="#1FB6E8" stroke="#1FB6E8"/></g><g data-part="one"><path d="M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M10 7 H38 A5 5 0 0 1 43 12 V18.33 H5 V12 A5 5 0 0 1 10 7 Z" fill="#1FB6E8" stroke="#1FB6E8"/></g></g></svg>`,
  parts: {two: null, three: null, one: null},
  motion: [{verb: "open", part: "one", hinge: [24, 7], mode: "fold", axis: "y", fold: 1.6, hold: 240, sfx: "rows"}, {verb: "open", part: "two", hinge: [24, 24], angle: 0, lift: [0, 6.6], hold: 240, sfx: "none"}, {verb: "open", part: "three", hinge: [24, 41], mode: "fold", axis: "y", fold: 0.42, hold: 240, sfx: "none"}],
};
