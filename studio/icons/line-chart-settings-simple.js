// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "line-chart-settings-simple",
  label: "Line chart settings simple",
  group: "Chart actions",
  story: "Line climbs, gear turns",
  color: "#8B6CFF",
  body: "ui",
  size: 0.6,
  simple: "line-chart-settings",
  line: `<g data-part="base"><path class="liq" d="M5.16 5.56 L5.16 32.84 L5.27 33.82 L5.41 34.29 L5.71 34.97 L6.28 35.77 L7.01 36.43 L7.88 36.91 L8.58 37.13 L9.07 37.21 L22.05 37.24"/><path class="liq" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><g data-part="mark"><path class="liq" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28"/><path class="i o" d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84"/></g><path class="gap b" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/><g data-part="mark"><path class="i o" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 5.56 V32.84 A4.4 4.4 0 0 0 9.56 37.24 H37.28" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.64 26.68 L19.24 18.76 L25.4 23.6 L35.96 10.84" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rise", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 900, sfx: "cog", delay: 150}],
};
