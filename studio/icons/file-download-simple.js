// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-download-simple",
  label: "File download simple",
  group: "File types & states",
  story: "Page lifts, arrow drops in",
  color: "#4D8BF5",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "file-download",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="mark"><path class="liq" d="M24 21.5 V34.5 M18 28.5 L24 34.5 L30 28.5"/></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="mark"><path class="ko i" d="M24 21.5 V34.5"/><path class="ko i" d="M18 28.5 L24 34.5 L30 28.5"/></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><g data-part="mark"><path d="M24 21.5 V34.5" fill="none" stroke="#fff"/><path d="M18 28.5 L24 34.5 L30 28.5" fill="none" stroke="#fff"/></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", delay: 150, verb: "slide", by: [0, 2.5], hold: 80, sfx: "drop"}],
};
