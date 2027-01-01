// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-minus-simple",
  label: "Hospital minus simple",
  group: "Building actions",
  story: "Doors slide, minus slides",
  color: "#26C6A6",
  accent: "#FF8F4A",
  body: "stone",
  size: 7,
  simple: "hospital-minus",
  line: `<g data-part="base"><path class="s n" d="M22.73 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.53 5.68 L10.44 5.56 L32.02 5.59 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 29.83 L34.76 30.13 L33.98 30.18 L32.58 30.1 L32.12 30.17 L29.48 30.1 L27.99 30.35 L26.48 30.86 L25.26 31.76 L24.22 32.89 L23.84 33.55 L23.29 34.96 L23.2 36.46 Z"/><path d="M6.92 37.24 L6.93 8.84 L6.99 8.36 L7.12 7.9 L7.43 7.25 L7.71 6.86 L8.04 6.51 L8.41 6.2 L8.82 5.95 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.74 5.76 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L35.01 8.36 L35.07 8.84 L35.08 30.01 M3.4 37.24 L23.12 37.24 M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 32.38"/><path d="M21 12.16 V23.6 M15.28 17.88 H26.72"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><path class="ko i" d="M21 12.16 V23.6"/><path class="ko i" d="M15.28 17.88 H26.72"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#26C6A6" stroke="#26C6A6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#26C6A6"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><path d="M21 12.16 V23.6" fill="none" stroke="#fff"/><path d="M15.28 17.88 H26.72" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "swoosh", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
