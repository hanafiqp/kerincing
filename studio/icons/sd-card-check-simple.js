// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sd-card-check-simple",
  label: "SD card check simple",
  group: "Device actions",
  story: "Card clicks in, check lands",
  color: "#4F7BFF",
  accent: "#2FC274",
  body: "plastic",
  size: 0.15,
  simple: "sd-card-check",
  line: `<g data-part="base"><path class="s n" d="M24.5 41 L11.52 40.97 L10.58 40.74 L9.73 40.29 L9.01 39.65 L8.46 38.86 L8.12 37.96 L8 37 L8 9.5 L8.12 8.54 L8.26 8.08 L8.71 7.23 L9.35 6.51 L10.14 5.96 L10.58 5.76 L11.52 5.53 L25 5.5 L34 14.5 L34 32 L33.82 32.29 L33.06 31.71 L31.46 30.92 L30.65 30.72 L29.88 30.66 L28.26 30.74 L27.51 30.95 L26.76 31.23 L25.45 32.06 L24.42 33.18 L24.04 33.83 L23.39 35.22 L23.22 35.96 L23.12 37.49 L23.73 39.69 L24.11 40.36 Z"/><path d="M24.5 41 L11.52 40.97 L11.04 40.88 L10.36 40.65 L9.53 40.15 L8.85 39.47 L8.35 38.64 L8.07 37.72 L8 37 L8.01 9.26 L8.12 8.54 L8.35 7.86 L8.71 7.23 L9.35 6.51 L9.93 6.08 L10.36 5.85 L11.04 5.62 L11.76 5.51 L25 5.5 L34 14.5 L34 32.25 M16 13 L16 18.5 M23.5 13 L23.5 18.5"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z"/><path class="ko i" d="M16 13 V18.5"/><path class="ko i" d="M23.5 13 V18.5"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8 9.5 A4 4 0 0 1 12 5.5 H25 L34 14.5 V37 A4 4 0 0 1 30 41 H12 A4 4 0 0 1 8 37 Z" fill="#4F7BFF" stroke="#4F7BFF"/><path d="M16 13 V18.5" fill="none" stroke="#fff"/><path d="M23.5 13 V18.5" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "click", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
