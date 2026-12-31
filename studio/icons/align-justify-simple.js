// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "align-justify-simple",
  label: "Justify simple",
  group: "Text format",
  story: "Short lines stretch to both edges",
  color: "#14B8A6",
  body: "ui",
  size: 1.4,
  simple: "align-justify",
  line: `<path class="s" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/><g data-part="row1"><path d="M35.7 11.75 L12.3 11.75"/></g><g data-part="row2"><path d="M35.7 20.25 L12.3 20.25"/></g><g data-part="row3"><path d="M35.7 28.75 L12.3 28.75"/></g><g data-part="row4"><path d="M35.7 37.25 L12.3 37.25"/></g>`,
  glyph: `<path class="b" d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z"/><g data-part="row1"><path class="ko i" d="M35.7 11.75 L12.3 11.75"/></g><g data-part="row2"><path class="ko i" d="M35.7 20.25 L12.3 20.25"/></g><g data-part="row3"><path class="ko i" d="M35.7 28.75 L12.3 28.75"/></g><g data-part="row4"><path class="ko i" d="M35.7 37.25 L12.3 37.25"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4 H38 A4 4 0 0 1 42 8 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 V8 A4 4 0 0 1 10 4 Z" fill="#14B8A6" stroke="#14B8A6"/><g data-part="row1"><path d="M35.7 11.75 L12.3 11.75" fill="none" stroke="#fff"/></g><g data-part="row2"><path d="M35.7 20.25 L12.3 20.25" fill="none" stroke="#fff"/></g><g data-part="row3"><path d="M35.7 28.75 L12.3 28.75" fill="none" stroke="#fff"/></g><g data-part="row4"><path d="M35.7 37.25 L12.3 37.25" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {row1: null, row2: null, row3: null, row4: null},
  motion: [{verb: "open", part: "row1", hinge: [11, 11.75], mode: "fold", axis: "x", fold: 0.92, hold: 140, delay: 0, sfx: "typing"}, {verb: "open", part: "row2", hinge: [11, 20.25], mode: "fold", axis: "x", fold: 0.65, hold: 140, delay: 50, sfx: "none"}, {verb: "open", part: "row3", hinge: [11, 28.75], mode: "fold", axis: "x", fold: 0.85, hold: 140, delay: 100, sfx: "none"}, {verb: "open", part: "row4", hinge: [11, 37.25], mode: "fold", axis: "x", fold: 0.46, hold: 140, delay: 150, sfx: "none"}],
};
