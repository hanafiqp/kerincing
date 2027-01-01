// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-edit-simple",
  label: "File edit simple",
  group: "File actions",
  story: "Page lifts, pencil scribbles",
  color: "#4D8BF5",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "file-edit",
  line: `<g data-part="page"><path class="s n" d="M36 23 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.22 8.05 L6 9.5 L6 36.5 L6.1 37.48 L6.59 38.86 L7.13 39.67 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22 41.5 L22.7 40.12 L22.99 37.95 L23.31 36.92 L23.71 35.96 L24.27 35.07 L30.15 29.21 L32.27 26.99 L35.09 24.25 Z"/><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g><path d="M36 23.25 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L8.02 5.48 L7.64 5.8 L6.98 6.52 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22.25 41.5 M25 4.5 L25 15.5 L36 15.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></g></svg>`,
  parts: {page: null, mark: "page"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", delay: 150, verb: "ring", pivot: [36.5, 36.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write"}],
};
