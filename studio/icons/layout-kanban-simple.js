// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-kanban-simple",
  label: "Kanban board simple",
  group: "Layout",
  story: "A card moves to the next column",
  color: "#2FBF71",
  accent: "#FFC933",
  body: "ui",
  size: 1,
  simple: "layout-kanban",
  line: `<path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M14.5 15 V33 M33.5 15 V20.5"/><g data-part="card"><path d="M24 15 V26.5"/></g>`,
  glyph: `<path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><g data-part="card"><path class="ko i" d="M24 15 V26.5"/></g><path class="ko i" d="M14.5 15 V33"/><path class="ko i" d="M33.5 15 V20.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#2FBF71" stroke="#2FBF71"/><g data-part="card"><path d="M24 15 V26.5" fill="none" stroke="#fff"/></g><path d="M14.5 15 V33" fill="none" stroke="#fff"/><path d="M33.5 15 V20.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {card: null},
  motion: [{verb: "slide", part: "card", by: [9.75, 0], hold: 380, material: "switch", sfx: "card"}],
};
