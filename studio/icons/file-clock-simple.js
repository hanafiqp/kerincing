// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-clock-simple",
  label: "File clock simple",
  group: "File actions",
  story: "Page lifts, hands tick",
  color: "#4D8BF5",
  accent: "#B98CFF",
  body: "paper",
  size: 0.9,
  simple: "file-clock",
  line: `<g data-part="page"><path class="s n" d="M36 19.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.22 8.05 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.84 39.28 L7.83 40.37 L9.09 41.12 L10.02 41.4 L11 41.5 L21 41.5 L20.25 39.07 L19.96 37.83 L19.78 36.58 L19.7 35.32 L19.73 34.05 L19.86 32.79 L20.09 31.55 L20.43 30.33 L20.87 29.14 L21.4 27.99 L22.03 26.89 L22.74 25.84 L23.54 24.86 L24.42 23.95 L25.37 23.11 L26.39 22.35 L27.46 21.69 L28.59 21.11 L29.76 20.63 L30.97 20.24 L32.2 19.96 L33.45 19.78 L34.72 19.7 Z"/><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g><path d="M36 19.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.86 4.98 L8.43 5.21 L7.83 5.63 L7.46 5.96 L6.84 6.72 L6.48 7.36 L6.22 8.05 L6.05 8.77 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L21 41.5 M25 4.5 L25 15.5 L36 15.5"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g><path class="ko i" d="M25 4.5 V15.5 H36"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {page: null, mark: "page", hands: "mark"},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "spin", part: "hands", pivot: [35, 35.4], style: "tick", step: 90, steps: 4, delay: 50}],
};
