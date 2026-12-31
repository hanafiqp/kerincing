// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "database-off-simple",
  label: "Database off simple",
  group: "Cloud actions",
  story: "Top disc lifts, line strikes it out",
  color: "#FF8A4C",
  accent: "#FFC83D",
  body: "metal",
  size: 1.3,
  simple: "database-off",
  line: `<path class="s" d="M8 17.25 L8 36.12 L8.08 36.61 L8.27 37.09 L8.55 37.55 L9.03 38.11 L9.65 38.65 L10.57 39.25 L11.67 39.81 L12.92 40.32 L14.32 40.77 L15.59 41.1 L17.22 41.43 L18.66 41.65 L20.48 41.85 L22.05 41.96 L23.67 42 L25.31 41.98 L26.9 41.9 L28.74 41.73 L30.21 41.53 L31.88 41.22"/><g data-part="top"><path class="s n" d="M16.58 7.18 L20.3 6.66 L23.75 6.5 L27.21 6.62 L30.52 7.02 L33.52 7.68 L36.08 8.56 L37 9 L38.06 9.64 L38.71 10.14 L39.38 10.84 L39.72 11.39 L39.97 12.13 L39.99 12.69 L39.88 13.24 L39.62 13.8 L39.23 14.34 L38.51 15.03 L37.81 15.53 L36.71 16.15 L35.74 16.57 L33.52 17.32 L30.97 17.9 L27.7 18.34 L27.16 18.21 L25.88 16.95 L25.13 16.08 L18.13 9.12 Z"/><path d="M16.36 7.23 L17.93 6.95 L19.58 6.73 L21.28 6.59 L22.76 6.52 L24.5 6.5 L26.23 6.56 L27.94 6.68 L29.6 6.88 L31.2 7.14 L32.5 7.42 L33.92 7.79 L35.23 8.22 L36.4 8.71 L37.42 9.23 L38.29 9.8 L38.99 10.4 L39.51 11.02 L39.84 11.66 L39.98 12.22 L39.97 12.87 L39.77 13.52 L39.38 14.16 L38.81 14.77 L38.06 15.36 L37.15 15.92 L36.08 16.44 L34.87 16.9 L33.52 17.32 L32.07 17.68 L30.52 17.98 L28.9 18.21 L27.46 18.36"/></g><path d="M40 30.75 L40 12.5 M8 24.5 L8.05 24.99 L8.21 25.47 L8.47 25.94 L8.92 26.5 L9.39 26.94 L10.09 27.46 L10.74 27.85 L11.67 28.31 L13.6 29.05 L15.85 29.66 L18.37 30.11 L21.1 30.4 M37.08 27.94 L38.35 27.15 L38.86 26.72 L39.28 26.28 L39.61 25.82 L39.84 25.35 L39.97 24.87 L40 24.5"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M8 12.5v23.5c0 3.3 7.2 6 16 6s16-2.7 16-6V12.5"/><g data-part="top"><path class="gap b" d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z"/><path class="b" d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g><path class="ko i" d="M8 24.5c0 3.3 7.2 6 16 6s16-2.7 16-6"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.5v23.5c0 3.3 7.2 6 16 6s16-2.7 16-6V12.5" fill="#FF8A4C" stroke="#FF8A4C"/><g data-part="top"><path d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M8 12.5A16 6 0 0 1 40 12.5A16 6 0 0 1 8 12.5Z" fill="#FF8A4C" stroke="#FF8A4C"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g><path d="M8 24.5c0 3.3 7.2 6 16 6s16-2.7 16-6" fill="none" stroke="#fff"/></g></svg>`,
  parts: {top: null, mark: null},
  motion: [{verb: "slide", part: "top", by: [0, -3.4], hold: 120, material: "drawer"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
