// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-mic-simple",
  label: "File mic simple",
  group: "File types & states",
  story: "Page lifts, mic taps",
  color: "#4D8BF5",
  accent: "#FF8F4A",
  body: "paper",
  size: 0.9,
  simple: "file-mic",
  line: `<g data-part="page"><path class="s n" d="M36 23 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.02 9.01 L6.02 36.99 L6.22 37.95 L6.59 38.86 L7.13 39.67 L7.83 40.37 L9.09 41.12 L10.51 41.48 L24.5 41.5 L24.31 40.57 L23.57 38.77 L23.31 37.81 L23.09 35.8 L23.05 34.77 L23.19 33.75 L23.88 31.81 L25.19 30.21 L31.03 24.73 L31.89 24.08 L32.84 23.58 L33.87 23.24 L34.93 23.09 Z"/><path d="M36 23 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.59 38.86 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.22 40.66 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L24.5 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac liq" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="liq" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35 M36.5 42.1 V45.4"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z"/><path class="gap b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="gap i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="gap i" d="M36.5 42.1 V45.4"/><g data-part="mark"><path class="b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="i" d="M36.5 42.1 V45.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#FF8F4A" stroke="#FF8F4A"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#FF8F4A"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "press", depth: 1.8, sfx: "pop", delay: 150}],
};
