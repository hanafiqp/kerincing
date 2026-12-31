// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "grid-off-simple",
  label: "Grid off simple",
  group: "Lists & layers",
  story: "Tiles pop, line strikes it out",
  color: "#4C7DFF",
  accent: "#FF5263",
  body: "ui",
  size: 0.8,
  simple: "grid-off",
  line: `<path class="s" d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z"/><path class="s" d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/><g data-part="tl"><path d="M15.25 6 L16.74 6.01 L17.69 6.18 L18.57 6.58 L19.33 7.17 L19.92 7.93 L20.32 8.81 L20.49 9.76 L20.5 11.25 M11.25 20.5 L9.76 20.49 L8.81 20.32 L7.93 19.92 L7.17 19.33 L6.58 18.57 L6.18 17.69 L6.01 16.74 L6 15.25"/></g><path d="M36.75 27.5 L38.24 27.51 L39.19 27.68 L40.07 28.08 L40.83 28.67 L41.42 29.43 L41.82 30.31 L41.99 31.26 L42 32.75 M32.75 42 L31.26 41.99 L30.31 41.82 L29.43 41.42 L28.67 40.83 L28.08 40.07 L27.68 39.19 L27.51 38.24 L27.5 36.75"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M31.5 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V31.5 A4 4 0 0 1 31.5 27.5 Z"/><g data-part="tl"><path class="b" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V16.5 A4 4 0 0 1 16.5 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z"/></g><path class="b" d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z"/><path class="b" d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M31.5 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V31.5 A4 4 0 0 1 31.5 27.5 Z" fill="#4C7DFF" stroke="#4C7DFF"/><g data-part="tl"><path d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V16.5 A4 4 0 0 1 16.5 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z" fill="#4C7DFF" stroke="#4C7DFF"/></g><path d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z" fill="#4C7DFF" stroke="#4C7DFF"/><path d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z" fill="#4C7DFF" stroke="#4C7DFF"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {tl: null, mark: null},
  motion: [{verb: "pop", part: "tl", scale: 1.16, tone: "pop"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
