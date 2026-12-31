// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "kanban-simple",
  label: "Kanban simple",
  group: "Plans & scans",
  story: "Moves to done",
  color: "#16B8C4",
  accent: "#FFBE2E",
  body: "ui",
  size: 0.8,
  simple: "kanban",
  line: `<g data-part="cols"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M15 15 V33"/></g><g data-part="cards"><path d="M24 15 V22"/></g><g data-part="done"><path d="M33 15 V28"/></g>`,
  glyph: `<g data-part="cols"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M15 15 V33"/></g><g data-part="cards"><path class="ko i" d="M24 15 V22"/></g><g data-part="done"><path class="ko i" d="M33 15 V28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cols"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M15 15 V33" fill="none" stroke="#fff"/></g><g data-part="cards"><path d="M24 15 V22" fill="none" stroke="#fff"/></g><g data-part="done"><path d="M33 15 V28" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {cols: null, cards: null, done: null},
  motion: [{verb: "slide", part: "cards", by: [0, 6], hold: 50, sfx: "card"}],
};
