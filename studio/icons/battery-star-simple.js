// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-star-simple",
  label: "Battery star simple",
  group: "Device states",
  story: "Cells fill up, star twirls",
  color: "#84CC16",
  accent: "#FFC83D",
  body: "metal",
  size: 0.3,
  simple: "battery-star",
  line: `<g data-part="base"><path class="s n" d="M26.25 28.48 L7.31 28.45 L6.35 28.23 L5.89 28.04 L5.46 27.81 L4.69 27.19 L4.07 26.42 L3.84 25.99 L3.51 25.06 L3.43 24.57 L3.43 13.03 L3.51 12.54 L3.84 11.61 L4.07 11.18 L4.69 10.41 L5.06 10.08 L5.89 9.56 L6.35 9.37 L7.31 9.15 L30.24 9.12 L30.73 9.15 L31.69 9.37 L32.58 9.79 L33.35 10.41 L33.97 11.18 L34.2 11.61 L34.39 12.07 L34.61 13.03 L34.64 22.16 L34.27 22.68 L33.07 23.24 L32.35 23.77 L31.42 24.77 L30.7 25.91 L29.82 27.81 L29.1 28.03 L27.21 28.24 L26.81 28.41 Z"/><path d="M26.25 28.48 L7.55 28.47 L6.82 28.37 L6.12 28.15 L5.46 27.81 L4.87 27.36 L4.36 26.82 L3.84 25.99 L3.57 25.3 L3.43 24.57 L3.4 13.52 L3.51 12.54 L3.73 11.84 L3.95 11.39 L4.52 10.59 L5.25 9.93 L5.89 9.56 L6.35 9.37 L7.06 9.18 L7.8 9.12 L30.24 9.12 L31.22 9.23 L31.92 9.45 L32.79 9.93 L33.52 10.59 L34.09 11.39 L34.39 12.07 L34.53 12.54 L34.64 13.52 L34.64 22.36 M39.04 16.16 L39.04 21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "charge", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
