// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "users-off-simple",
  label: "Users off simple",
  group: "User roles",
  story: "The team nods, line strikes it out",
  color: "#12B5CB",
  accent: "#FF5263",
  body: "creature",
  size: 0.9,
  simple: "users-off",
  line: `<g data-part="base"><path class="s n" d="M31 40.5 L4.5 40.5 L4.54 39.5 L4.73 38.02 L5.09 36.57 L5.41 35.62 L6.03 34.26 L6.52 33.39 L7.08 32.56 L8.02 31.41 L8.72 30.69 L9.86 29.73 L11.11 28.89 L11.98 28.42 L13.36 27.82 L14.31 27.52 L15.77 27.19 L16.75 27.06 L17.75 27 L18.24 27.22 L28.94 37.95 Z"/><path d="M17.51 8.32 L18.49 8.32 L19.23 8.4 L19.95 8.55 L20.66 8.77 L21.34 9.06 L22.2 9.55 L22.8 9.98 L23.36 10.47 L24.02 11.2 L24.45 11.8 L24.94 12.66 L25.23 13.34 L25.45 14.05 L25.6 14.77 L25.7 15.75 L25.68 16.49"/><path d="M4.5 40.5 L4.56 39.25 L4.78 37.77 L5.09 36.57 L5.5 35.39 L6.03 34.26 L6.79 32.97 L7.53 31.97 L8.37 31.04 L9.28 30.19 L10.47 29.29 L11.54 28.65 L12.66 28.1 L14.07 27.59 L15.27 27.28 L16.51 27.08 L17.75 27 M37.21 28.13 L38.42 28.98 L39.53 29.97 L40.52 31.07 L41.39 32.27"/><path d="M31.5 8.7 L32.42 9.08 L33.49 9.71 L34.45 10.51 L35.11 11.25 L35.8 12.29 L36.22 13.2 L36.58 14.39 L36.74 15.63 L36.73 16.62 L36.52 17.85 L36.22 18.8 L35.68 19.92 L34.96 20.94 L34.08 21.83 L33.08 22.56 L32.2 23.03"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 40.5a13.5 13.5 0 0 1 27 0 Z"/><path class="b" d="M25.7 16 A7.7 7.7 0 0 1 18 23.7 A7.7 7.7 0 0 1 10.3 16 A7.7 7.7 0 0 1 18 8.3 A7.7 7.7 0 0 1 25.7 16 Z"/><path class="i" d="M37 28a13.5 13.5 0 0 1 6.5 12.5"/><path class="i" d="M31.5 8.7a7.7 7.7 0 0 1 0 14.6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 40.5a13.5 13.5 0 0 1 27 0 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M25.7 16 A7.7 7.7 0 0 1 18 23.7 A7.7 7.7 0 0 1 10.3 16 A7.7 7.7 0 0 1 18 8.3 A7.7 7.7 0 0 1 25.7 16 Z" fill="#12B5CB" stroke="#12B5CB"/><path d="M37 28a13.5 13.5 0 0 1 6.5 12.5" fill="none" stroke="#12B5CB"/><path d="M31.5 8.7a7.7 7.7 0 0 1 0 14.6" fill="none" stroke="#12B5CB"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "greet", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
