// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hospital-search-simple",
  label: "Hospital search simple",
  group: "Work & school",
  story: "Doors slide, lens looks round",
  color: "#26C6A6",
  accent: "#46C8FF",
  body: "stone",
  size: 6,
  simple: "hospital-search",
  line: `<g data-part="base"><path class="s n" d="M22.73 37.24 L6.92 37.24 L6.95 8.62 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.09 5.83 L9.98 5.59 L10.44 5.56 L32.02 5.59 L32.91 5.83 L33.7 6.29 L34.35 6.94 L34.81 7.73 L35.05 8.62 L35.08 9.08 L35.08 22.42 L32.48 22.7 L31.61 22.87 L29.93 23.46 L28.33 24.26 L26.17 25.87 L25.04 27.26 L24.01 28.73 L23.26 30.35 L23.01 31.21 L22.69 32.95 L22.58 34.68 L22.7 36.39 Z"/><path d="M6.92 37.24 L6.93 8.84 L7.05 8.13 L7.21 7.68 L7.43 7.25 L7.71 6.86 L8.04 6.51 L8.41 6.2 L8.82 5.95 L9.49 5.69 L9.96 5.59 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.51 5.69 L32.96 5.85 L33.39 6.07 L33.96 6.51 L34.44 7.05 L34.79 7.68 L34.95 8.13 L35.05 8.6 L35.08 9.08 L35.08 22.29 M3.4 37.24 L22.62 37.24 M17.48 37.24 L17.48 30.2 L23.06 30.2"/><path d="M21 12.16 V23.6 M15.28 17.88 H26.72"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/><path class="ko i" d="M21 12.16 V23.6"/><path class="ko i" d="M15.28 17.88 H26.72"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#26C6A6" stroke="#26C6A6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#26C6A6"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/><path d="M21 12.16 V23.6" fill="none" stroke="#fff"/><path d="M15.28 17.88 H26.72" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "beep", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
