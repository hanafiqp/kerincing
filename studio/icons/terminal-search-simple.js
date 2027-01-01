// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-search-simple",
  label: "Terminal search simple",
  group: "Device states",
  story: "Cursor blinks, lens looks round",
  color: "#12B886",
  accent: "#46C8FF",
  body: "ui",
  size: 0.9,
  simple: "terminal-search",
  line: `<g data-part="base"><path class="s n" d="M22.47 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L4.8 34.7 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.87 10.35 L3.95 9.86 L4.28 8.93 L4.51 8.5 L5.13 7.73 L5.9 7.11 L6.33 6.88 L7.26 6.55 L7.75 6.47 L33.76 6.44 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L38.05 9.86 L38.13 10.35 L38.16 22.63 L37.2 22.84 L34.37 22.52 L32.46 22.71 L31.5 22.91 L30.55 23.17 L28.76 23.99 L27.15 25.13 L26.41 25.78 L25.07 27.22 L23.94 28.84 L22.88 31.58 L22.56 33.5 L22.51 34.46 L22.62 35.42 Z"/><path d="M22.61 36.36 L7.75 36.33 L6.79 36.11 L5.9 35.69 L5.13 35.07 L4.51 34.3 L4.09 33.41 L3.95 32.94 L3.85 32.21 L3.85 10.59 L3.95 9.86 L4.28 8.93 L4.65 8.29 L5.31 7.56 L5.9 7.11 L6.79 6.69 L7.5 6.5 L8.24 6.44 L33.76 6.44 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.61 8.71 L37.83 9.16 L38.1 10.1 L38.16 10.84 L38.16 23.02"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
