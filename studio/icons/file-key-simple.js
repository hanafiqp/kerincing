// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-key-simple",
  label: "File key simple",
  group: "File types & states",
  story: "Page lifts, key turns",
  color: "#4D8BF5",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "file-key",
  line: `<g data-part="page"><path class="s n" d="M36 27.5 L36 15.5 L25 4.5 L10.51 4.52 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.59 7.14 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.84 39.28 L7.83 40.37 L9.09 41.12 L10.51 41.48 L22 41.5 L22.09 39.24 L22.26 38.15 L22.92 36.11 L23.97 34.32 L25.24 32.82 L26.67 31.63 L28.2 30.77 L29.76 30.24 L31.23 29.94 L32.59 29.82 L33.87 29.95 L34.85 29.2 L35.39 28.63 Z"/><path d="M36 27.75 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.02 5.48 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.1 8.52 L6.01 9.25 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="liq" d="M35.6 37.4 L43.8 29.2 M40 33 L43.6 36.6"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="gap i" d="M35.6 37.4 L43.8 29.2"/><path class="gap i" d="M40 33 L43.6 36.6"/><g data-part="mark"><path class="i" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="i" d="M35.6 37.4 L43.8 29.2"/><path class="i" d="M40 33 L43.6 36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="none" stroke="#FF8F4A"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#FF8F4A"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
