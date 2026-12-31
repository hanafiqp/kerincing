// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-check-simple",
  label: "Tablet check simple",
  group: "Device actions",
  story: "Tablet tilts, check lands",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "glass",
  size: 0.8,
  simple: "tablet-check",
  line: `<g data-part="base"><path class="s n" d="M23.21 38.56 L9.95 38.53 L8.99 38.31 L8.1 37.89 L7.33 37.27 L6.71 36.5 L6.29 35.61 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.29 7.19 L6.71 6.3 L7.33 5.53 L7.7 5.2 L8.53 4.68 L9.46 4.35 L9.95 4.27 L32.05 4.27 L33.01 4.49 L33.9 4.91 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.85 7.66 L35.96 8.64 L35.96 30.23 L35.63 30.91 L34.32 32.48 L33.89 32.37 L32.99 31.64 L32.11 31.17 L31.22 30.87 L30.28 30.67 L29.36 30.63 L28.5 30.75 L26.75 31.24 L25.96 31.67 L25.28 32.22 L24.73 32.86 L23.73 34.3 L23.4 35.11 L23.22 35.96 L23.23 37.69 Z"/><path d="M23.11 38.56 L10.44 38.56 L9.7 38.5 L8.76 38.23 L8.1 37.89 L7.7 37.6 L7 36.9 L6.71 36.5 L6.37 35.84 L6.15 35.14 L6.04 34.16 L6.05 8.39 L6.21 7.42 L6.59 6.51 L6.85 6.09 L7.33 5.53 L8.1 4.91 L8.99 4.49 L9.46 4.35 L10.19 4.25 L31.56 4.24 L32.3 4.3 L33.01 4.49 L33.9 4.91 L34.49 5.36 L35.15 6.09 L35.52 6.73 L35.85 7.66 L35.95 8.39 L35.96 30.44"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
