// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-arrow-down-simple",
  label: "User arrow down simple",
  group: "User roles",
  story: "Head turns, arrow darts",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-arrow-down",
  line: `<path class="s n" d="M25.5 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.62 36.4 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L22.6 28.58 L25.06 28.93 L27.34 29.52 L28.6 29.99 L29.79 30.56 L29.92 31.19 L29.28 31.22 L27.66 31.8 L26.26 32.81 L25.4 33.66 L24.55 35.21 L24.22 36.93 L24.14 38.12 L24.37 39.28 L24.81 40.38 L25.43 41.38 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.61 40.12 L4.75 39.23 L5 38.15 L5.56 36.54 L5.91 35.79 L6.43 34.89 L6.89 34.22 L7.53 33.42 L8.09 32.82 L8.86 32.13 L9.52 31.61 L10.4 31.02 L11.14 30.59 L12.13 30.11 L13.17 29.69 L14.27 29.33 L16.38 28.84 L17.62 28.66 L18.9 28.55 L21.31 28.51 L23.63 28.69 L24.86 28.89 L26.04 29.14 L26.95 29.4 L28.04 29.77 L29.07 30.2 L30.05 30.7"/><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
