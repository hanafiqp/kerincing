// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headphones-off-simple",
  label: "Headphones off simple",
  group: "Basic devices",
  story: "Headphones sway, line strikes it out",
  color: "#C026D3",
  accent: "#FF5263",
  body: "plastic",
  size: 0.7,
  simple: "headphones-off",
  line: `<g data-part="base"><path class="s" d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z"/><path d="M5 32 L5 24.75 L5.04 23.75 L5.16 22.51 L5.42 21.03 L5.86 19.34 L6.36 17.93 L7.09 16.34 M16.59 7.51 L17.99 6.98 L19.18 6.62 L20.65 6.3 L21.88 6.12 L23.13 6.02 L24.62 6.01 L26.12 6.12 L27.35 6.3 L28.57 6.56 L29.78 6.9 L30.95 7.32 L32.32 7.92 L33.43 8.5 L34.7 9.3 L35.9 10.19 L36.85 11 L37.74 11.88 L38.57 12.81 L39.34 13.79 L40.18 15.04 L40.8 16.12 L41.34 17.24 L41.82 18.4 L42.21 19.58 L42.68 21.52 L42.84 22.51 L42.96 23.75 L43 25 L43 32"/><path d="M36.58 27.26 L37.04 27.12 L37.76 27.01 L39 27 L39.72 27.07 L40.19 27.18 L40.86 27.46 L41.27 27.71 L41.83 28.17 L42.15 28.53 L42.54 29.14 L42.82 29.81 L42.93 30.28 L43 31 L43 33.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M38 27 H39 A4 4 0 0 1 43 31 V38 A4 4 0 0 1 39 42 H38 A4 4 0 0 1 34 38 V31 A4 4 0 0 1 38 27 Z"/><path class="b" d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z"/><path class="i" d="M5 32 V25 A19 19 0 0 1 43 25 V32"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M38 27 H39 A4 4 0 0 1 43 31 V38 A4 4 0 0 1 39 42 H38 A4 4 0 0 1 34 38 V31 A4 4 0 0 1 38 27 Z" fill="#C026D3" stroke="#C026D3"/><path d="M9 27 H10 A4 4 0 0 1 14 31 V38 A4 4 0 0 1 10 42 H9 A4 4 0 0 1 5 38 V31 A4 4 0 0 1 9 27 Z" fill="#C026D3" stroke="#C026D3"/><path d="M5 32 V25 A19 19 0 0 1 43 25 V32" fill="none" stroke="#C026D3"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 7, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
