// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-bookmark-simple",
  label: "File bookmark simple",
  group: "File types & states",
  story: "Page lifts, ribbon drops",
  color: "#4D8BF5",
  accent: "#FF5263",
  body: "paper",
  size: 0.9,
  simple: "file-bookmark",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L11 4.5 L9.55 4.72 L8.22 5.34 L7.13 6.33 L6.38 7.59 L6.1 8.52 L6 9.5 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L24.5 41.5 L24.86 40.35 L24.83 28.43 L25.04 27.18 L25.44 25.98 L26.03 24.87 L26.85 23.94 L27.85 23.24 L28.96 22.7 L30.13 22.35 L32.58 22.22 L34.9 22.29 Z"/><path d="M36 22 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.22 5.34 L7.46 5.96 L6.98 6.52 L6.71 6.93 L6.38 7.59 L6.15 8.29 L6.05 8.77 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.59 38.86 L6.84 39.28 L7.3 39.86 L7.64 40.2 L8.22 40.66 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L24.75 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/><g data-part="mark"><path class="i" d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.2 28.6 H41.8 V44.8 L36.5 40.4 L31.2 44.8 Z" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, 3], hold: 70, sfx: "tuck", delay: 150}],
};
