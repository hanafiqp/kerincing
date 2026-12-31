// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "printer-off-simple",
  label: "Printer off simple",
  group: "Basic documents",
  story: "Paper feeds, line strikes it out",
  color: "#EE5B87",
  accent: "#FFC83D",
  body: "plastic",
  size: 1.8,
  simple: "printer-off",
  line: `<path class="s" d="M14 35 L10.51 34.98 L9.79 34.85 L8.86 34.52 L8.02 34.02 L7.3 33.36 L6.71 32.57 L6.38 31.91 L6.22 31.45 L6.05 30.73 L6 30 L6 22 L6.05 21.27 L6.22 20.55 L6.38 20.09 L6.84 19.22 L7.46 18.46 L7.83 18.13 L8.43 17.71"/><path class="s" d="M26.25 17 L37.49 17.02 L38.21 17.15 L39.14 17.48 L39.78 17.84 L40.54 18.46 L41.16 19.22 L41.62 20.09 L41.9 21.02 L41.99 21.75 L41.99 30.25 L41.85 31.21 L41.62 31.91 L41.41 32.36"/><g data-part="page"><path class="s n" d="M32.36 41.67 L31.93 41.85 L31 42 L17 42 L16.07 41.85 L15.24 41.43 L14.88 41.12 L14.33 40.36 L14.04 39.47 L14.04 30.53 L14.33 29.64 L14.88 28.88 L15.64 28.33 L16.53 28.04 L19.04 28.04 L19.27 28.31 L19.59 28.5 L19.78 28.81 L20.33 29.25 L21.68 30.71 L23.1 32.05 L30.18 39.19 Z"/><path d="M32.43 41.64 L31.74 41.91 L31 42 L17 42 L16.51 41.96 L16.03 41.84 L15.36 41.51 L14.97 41.21 L14.63 40.84 L14.25 40.21 L14.09 39.74 L14.01 39.25 L14 31 L14.09 30.26 L14.36 29.57 L14.79 28.97 L15.16 28.63 L15.79 28.25 L16.26 28.09 L16.75 28.01 L18.75 28"/></g><path d="M15.25 6 L34 6 L34 17"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M14 35h-3a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-3"/><g data-part="page"><path class="gap b" d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z"/><path class="b" d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><path class="i" d="M14 17V6h20v11"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 35h-3a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5h-3" fill="#EE5B87" stroke="#EE5B87"/><g data-part="page"><path d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17 28 H31 A3 3 0 0 1 34 31 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 V31 A3 3 0 0 1 17 28 Z" fill="#EE5B87" stroke="#EE5B87"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M14 17V6h20v11" fill="none" stroke="#EE5B87"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "page", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
