// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-check-simple",
  label: "User check simple",
  group: "Users",
  story: "Head turns, check lands",
  color: "#12B5CB",
  accent: "#2FC274",
  body: "creature",
  size: 0.8,
  simple: "user-check",
  line: `<g data-part="body"><path class="s n" d="M25 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.62 36.4 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L22.6 28.58 L25.06 28.93 L27.34 29.52 L28.6 29.99 L29.79 30.56 L28.55 30.69 L27.94 30.84 L26.12 31.56 L25.12 32.34 L24.38 33.32 L23.71 34.4 L23.21 36.2 L23.12 37.46 L23.34 38.69 L23.55 39.29 L24.13 40.41 L24.9 41.4 Z"/><path d="M4.5 42 L4.61 40.12 L4.75 39.23 L5 38.15 L5.56 36.54 L5.91 35.79 L6.43 34.89 L6.89 34.22 L7.53 33.42 L8.09 32.82 L8.86 32.13 L9.52 31.61 L10.4 31.02 L11.14 30.59 L12.13 30.11 L13.17 29.69 L14.27 29.33 L16.38 28.84 L17.62 28.66 L18.9 28.55 L21.31 28.51 L23.63 28.69 L25.81 29.09 L26.73 29.33 L27.83 29.69 L28.87 30.11 L29.86 30.59"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", delay: 150, verb: "pop", scale: 1.2, sfx: "success"}],
};
