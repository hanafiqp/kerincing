// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-dollar-simple",
  label: "File dollar simple",
  group: "File types & states",
  story: "Page lifts, dollar chimes",
  color: "#4D8BF5",
  accent: "#2FC274",
  body: "paper",
  size: 0.9,
  simple: "file-dollar",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="mark"><path class="liq" d="M28.6 23.3 C27.6 21.7 26 21 24 21 C21.2 21 19.2 22.3 19.2 24.4 C19.2 29.2 28.9 26.9 28.9 31.6 C28.9 33.8 26.8 35 24 35 C21.8 35 20 34.2 19 32.6 M24 18 V21 M24 35 V37"/></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="mark"><path class="ko i" d="M28.6 23.3 C27.6 21.7 26 21 24 21 C21.2 21 19.2 22.3 19.2 24.4 C19.2 29.2 28.9 26.9 28.9 31.6 C28.9 33.8 26.8 35 24 35 C21.8 35 20 34.2 19 32.6"/><path class="ko i" d="M24 18 V21"/><path class="ko i" d="M24 35 V37"/></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><g data-part="mark"><path d="M28.6 23.3 C27.6 21.7 26 21 24 21 C21.2 21 19.2 22.3 19.2 24.4 C19.2 29.2 28.9 26.9 28.9 31.6 C28.9 33.8 26.8 35 24 35 C21.8 35 20 34.2 19 32.6" fill="none" stroke="#fff"/><path d="M24 18 V21" fill="none" stroke="#fff"/><path d="M24 35 V37" fill="none" stroke="#fff"/></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", delay: 150, verb: "pop", scale: 1.15, sfx: "coin"}],
};
