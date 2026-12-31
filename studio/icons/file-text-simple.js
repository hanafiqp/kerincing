// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-text-simple",
  label: "File text simple",
  group: "File actions",
  story: "Page lifts, lines write",
  color: "#4D8BF5",
  body: "paper",
  size: 0.9,
  simple: "file-text",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="mark"><path d="M17 19 H20 M17 27 H31 M17 35 H31"/></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="mark"><path class="ko i" d="M17 19 H20"/><path class="ko i" d="M17 27 H31"/><path class="ko i" d="M17 35 H31"/></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><g data-part="mark"><path d="M17 19 H20" fill="none" stroke="#fff"/><path d="M17 27 H31" fill="none" stroke="#fff"/><path d="M17 35 H31" fill="none" stroke="#fff"/></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150}],
};
