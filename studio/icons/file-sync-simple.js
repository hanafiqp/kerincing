// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-sync-simple",
  label: "File sync simple",
  group: "File types & states",
  story: "Page lifts, arrows turn",
  color: "#4D8BF5",
  accent: "#16C1C8",
  body: "paper",
  size: 0.9,
  simple: "file-sync",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L11 4.5 L9.55 4.72 L8.22 5.34 L7.13 6.33 L6.38 7.59 L6.1 8.52 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22.5 41.5 L22.71 40.28 L22.46 39.24 L22.21 37.11 L22.28 34.96 L22.67 32.85 L23.38 30.82 L23.66 29.75 L23.61 28.44 L23.69 27.08 L23.9 25.69 L24.47 24.49 L25.21 23.39 L26.17 22.5 L27.3 21.85 L28.52 21.38 L29.88 21.28 L31.24 21.39 L32.59 21.81 L33.87 22.44 L34.94 22.29 Z"/><path d="M36 22 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.84 6.72 L6.48 7.36 L6.22 8.05 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22.75 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M44.2 35 A8 8 0 0 0 30 31.8 M28.8 38 A8 8 0 0 0 43 41.2 M30 27.6 V32.2 H34.6 M43 45.4 V40.8 H38.4"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z"/><path class="gap i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="gap i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="gap i" d="M30 27.6 V32.2 H34.6"/><path class="gap i" d="M43 45.4 V40.8 H38.4"/><g data-part="mark"><path class="i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="i" d="M30 27.6 V32.2 H34.6"/><path class="i" d="M43 45.4 V40.8 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#16C1C8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#16C1C8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#16C1C8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#16C1C8"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};
