// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-card-simple",
  label: "User card simple",
  group: "User roles",
  story: "Head turns, card slides",
  color: "#12B5CB",
  accent: "#5B7CFF",
  body: "creature",
  size: 0.8,
  simple: "user-card",
  line: `<g data-part="body"><path class="s n" d="M20.5 42 L4.5 42 L4.67 39.69 L5.17 37.57 L5.98 35.66 L6.61 34.61 L7.34 33.64 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.23 29.67 L15.47 29.02 L16.9 28.76 L18.4 28.58 L21.3 28.51 L21.31 29.15 L21.07 29.65 L20.94 30.19 L20.6 32.36 L20.67 32.93 L20.62 35.04 L20.69 37.61 L20.6 38.66 L20.69 39.71 L20.61 40.27 L20.71 41.35 Z"/><path d="M4.5 42 L4.56 40.58 L4.79 39.01 L5.12 37.74 L5.64 36.35 L6.21 35.25 L7.01 34.05 L7.95 32.97 L9.02 32 L10.21 31.14 L11.53 30.39 L12.96 29.77 L14.5 29.27 L16.14 28.89 L17.87 28.63 L19.69 28.51 L21.31 28.51"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M30 29.5 H41.5 A3 3 0 0 1 44.5 32.5 V40.5 A3 3 0 0 1 41.5 43.5 H30 A3 3 0 0 1 27 40.5 V32.5 A3 3 0 0 1 30 29.5 Z"/><path class="liq" d="M27 36.5 H44.5"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M30 29.5 H41.5 A3 3 0 0 1 44.5 32.5 V40.5 A3 3 0 0 1 41.5 43.5 H30 A3 3 0 0 1 27 40.5 V32.5 A3 3 0 0 1 30 29.5 Z"/><path class="gap i" d="M27 36.5 H44.5"/><g data-part="mark"><path class="i" d="M30 29.5 H41.5 A3 3 0 0 1 44.5 32.5 V40.5 A3 3 0 0 1 41.5 43.5 H30 A3 3 0 0 1 27 40.5 V32.5 A3 3 0 0 1 30 29.5 Z"/><path class="i" d="M27 36.5 H44.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M30 29.5 H41.5 A3 3 0 0 1 44.5 32.5 V40.5 A3 3 0 0 1 41.5 43.5 H30 A3 3 0 0 1 27 40.5 V32.5 A3 3 0 0 1 30 29.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M27 36.5 H44.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30 29.5 H41.5 A3 3 0 0 1 44.5 32.5 V40.5 A3 3 0 0 1 41.5 43.5 H30 A3 3 0 0 1 27 40.5 V32.5 A3 3 0 0 1 30 29.5 Z" fill="none" stroke="#5B7CFF"/><path d="M27 36.5 H44.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", delay: 150, verb: "slide", by: [1.5, 0], hold: 70, sfx: "card"}],
};
