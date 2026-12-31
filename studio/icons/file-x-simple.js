// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-x-simple",
  label: "File x simple",
  group: "File actions",
  story: "Page lifts, x shakes no",
  color: "#4D8BF5",
  accent: "#FF5263",
  body: "paper",
  size: 0.9,
  simple: "file-x",
  line: `<g data-part="page"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="mark"><path class="liq" d="M19 23.5 L29 33.5 M29 23.5 L19 33.5"/></g></g>`,
  glyph: `<g data-part="page"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="mark"><path class="ko i" d="M19 23.5 L29 33.5"/><path class="ko i" d="M29 23.5 L19 33.5"/></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><g data-part="mark"><path d="M19 23.5 L29 33.5" fill="none" stroke="#fff"/><path d="M29 23.5 L19 33.5" fill="none" stroke="#fff"/></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", delay: 150, verb: "ring", pivot: [24, 28.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny"}],
};
