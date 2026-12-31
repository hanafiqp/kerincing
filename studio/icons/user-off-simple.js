// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-off-simple",
  label: "User off simple",
  group: "Users",
  story: "Head turns, line strikes it out",
  color: "#12B5CB",
  accent: "#FF5263",
  body: "creature",
  size: 0.8,
  simple: "user-off",
  line: `<path class="s n" d="M32 41.5 L7.5 41.5 L8.1 39.08 L8.98 36.94 L10.12 35.05 L11.51 33.43 L13.13 32.06 L14.2 31.37 L15.34 30.76 L17.4 29.95 L20.09 29.31 L20.6 29.54 L22.99 32.04 L23.32 32.27 L23.66 32.69 L24.43 33.39 L30.18 39.19 Z"/><g data-part="head"><path class="s n" d="M18.17 8.82 L18.92 8.18 L19.75 7.64 L21.09 7.01 L22.04 6.73 L23.01 6.56 L24.49 6.51 L25.48 6.63 L26.44 6.86 L27.81 7.4 L28.67 7.9 L29.46 8.49 L30.51 9.54 L31.36 10.75 L31.99 12.09 L32.37 13.52 L32.5 15 L32.37 16.48 L31.99 17.91 L31.36 19.25 L30.82 20.08 L30.18 20.83 L29.69 20.65 L28.86 19.84 L28.54 19.63 L28.34 19.3 L27.76 18.82 L26.34 17.3 L25.25 16.3 L19.78 10.76 Z"/><path d="M18.17 8.82 L18.73 8.33 L19.33 7.9 L20.19 7.4 L20.86 7.1 L21.56 6.86 L22.28 6.68 L23.26 6.53 L24 6.5 L24.99 6.56 L25.72 6.68 L26.44 6.86 L27.37 7.2 L28.03 7.52 L28.88 8.04 L29.46 8.49 L30.01 8.99 L30.51 9.54 L30.96 10.12 L31.48 10.97 L31.8 11.63 L32.14 12.56 L32.32 13.28 L32.44 14.01 L32.5 14.75 L32.49 15.49 L32.41 16.23 L32.21 17.2 L31.99 17.91 L31.6 18.81 L31.23 19.46 L30.82 20.08 L30.18 20.83"/></g><path d="M7.5 41.5 L7.76 40.26 L8.1 39.08 L8.5 37.98 L8.98 36.94 L9.52 35.96 L10.12 35.05 L10.78 34.21 L11.66 33.28 L12.45 32.58 L13.3 31.94 L14.2 31.37 L15.34 30.76 L16.35 30.32 L17.61 29.88 L18.71 29.59 L20.09 29.31"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M7.5 41.5c1.5-8.5 8-12.5 16.5-12.5s15 4 16.5 12.5 Z"/><g data-part="head"><path class="b" d="M32.5 15 A8.5 8.5 0 0 1 24 23.5 A8.5 8.5 0 0 1 15.5 15 A8.5 8.5 0 0 1 24 6.5 A8.5 8.5 0 0 1 32.5 15 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 41.5c1.5-8.5 8-12.5 16.5-12.5s15 4 16.5 12.5 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M32.5 15 A8.5 8.5 0 0 1 24 23.5 A8.5 8.5 0 0 1 15.5 15 A8.5 8.5 0 0 1 24 6.5 A8.5 8.5 0 0 1 32.5 15 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [24, 25], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
