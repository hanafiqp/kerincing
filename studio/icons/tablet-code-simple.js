// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tablet-code-simple",
  label: "Tablet code simple",
  group: "Screens",
  story: "Tablet tilts, brackets type",
  color: "#14B8A6",
  accent: "#B98CFF",
  body: "glass",
  size: 0.8,
  simple: "tablet-code",
  line: `<g data-part="base"><path class="s n" d="M22.23 38.56 L9.95 38.53 L9.46 38.45 L8.53 38.12 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.07 8.15 L6.29 7.19 L6.71 6.3 L7.33 5.53 L7.7 5.2 L8.53 4.68 L8.99 4.49 L9.46 4.35 L10.44 4.24 L32.05 4.27 L33.01 4.49 L33.47 4.68 L34.3 5.2 L35 5.9 L35.52 6.73 L35.85 7.66 L35.96 8.64 L35.96 24.84 L35.2 25.15 L33.61 25.1 L31.95 25.19 L30.37 25.7 L28.96 26.59 L25.56 30.22 L24.44 31.57 L23.75 32.25 L23.2 33.03 L22.7 33.86 L22.36 34.76 L22.17 35.69 L22.15 36.65 L22.29 37.59 Z"/><path d="M22.37 38.56 L10.44 38.56 L9.7 38.5 L8.76 38.23 L8.1 37.89 L7.7 37.6 L7 36.9 L6.48 36.07 L6.15 35.14 L6.04 34.16 L6.04 8.64 L6.15 7.66 L6.37 6.96 L6.71 6.3 L7.33 5.53 L7.89 5.05 L8.76 4.57 L9.46 4.35 L10.44 4.24 L31.81 4.25 L32.54 4.35 L33.01 4.49 L33.47 4.68 L34.11 5.05 L34.67 5.53 L35.29 6.3 L35.71 7.19 L35.93 8.15 L35.96 24.99"/><path d="M18.36 31.52 H23.64"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z"/><path class="ko i" d="M18.36 31.52 H23.64"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10.44 4.24 H31.56 A4.4 4.4 0 0 1 35.96 8.64 V34.16 A4.4 4.4 0 0 1 31.56 38.56 H10.44 A4.4 4.4 0 0 1 6.04 34.16 V8.64 A4.4 4.4 0 0 1 10.44 4.24 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M18.36 31.52 H23.64" fill="none" stroke="#fff"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 1, tone: "none", sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
