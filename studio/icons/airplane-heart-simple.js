// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "airplane-heart-simple",
  label: "Airplane heart simple",
  group: "Flights & bags",
  story: "Plane banks, heart beats",
  color: "#5B8CFF",
  accent: "#FF5C93",
  body: "metal",
  size: 6,
  simple: "airplane-heart",
  line: `<g data-part="base"><path class="s n" d="M23.96 30.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27.21 9.41 L28.05 8.87 L29.34 8.37 L30.6 8.28 L31.37 8.45 L31.73 8.62 L32.39 9.11 L32.66 9.43 L33.05 10.13 L33.16 10.51 L33.24 11.31 L33.13 12.16 L32.63 13.45 L32.09 14.29 L31.4 15.09 L26.76 19.72 L28.37 26.01 L28.26 26.3 L27.66 26.76 L27.4 26.85 L26.11 28.09 L25.86 28.21 L24.76 29.63 L24.34 30.28 L24.3 30.56 Z"/><path d="M23.96 30.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 L27 9.57 L27.62 9.12 L28.69 8.57 L29.34 8.37 L29.77 8.29 L30.39 8.26 L30.8 8.3 L31.37 8.45 L31.73 8.62 L32.24 8.97 L32.66 9.43 L32.97 9.94 L33.16 10.51 L33.24 11.11 L33.21 11.73 L33.07 12.37 L32.84 13.02 L32.24 14.09 L31.59 14.9 L26.76 19.72 L28.37 26.01"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M32.39 9.11 C33.89 10.62 33.31 13.17 31.4 15.09 L26.76 19.72 L30.36 33.76 L27.46 36.66 L20.96 25.52 L16.04 30.45 L16.56 35.38 L14.24 37.7 L10.47 31.03 L3.8 27.26 L6.12 24.94 L11.05 25.46 L15.98 20.54 L4.84 14.04 L7.74 11.14 L21.78 14.74 L26.41 10.1 C28.33 8.19 30.88 7.61 32.39 9.11 Z" fill="#5B8CFF" stroke="#5B8CFF"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", part: "base", pivot: [20, 21], amp: 7, cycles: 1, tone: "none", sfx: "jet"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
