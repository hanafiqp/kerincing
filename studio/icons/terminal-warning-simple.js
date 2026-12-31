// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-warning-simple",
  label: "Terminal warning simple",
  group: "Device actions",
  story: "Cursor blinks, warning wobbles",
  color: "#12B886",
  accent: "#FFC83D",
  body: "ui",
  size: 0.9,
  simple: "terminal-warning",
  line: `<g data-part="base"><path class="s n" d="M29.83 36.36 L7.75 36.33 L7.26 36.25 L6.33 35.92 L5.5 35.4 L4.8 34.7 L4.28 33.87 L4.09 33.41 L3.95 32.94 L3.84 31.96 L3.84 10.84 L3.95 9.86 L4.09 9.39 L4.51 8.5 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L8.24 6.44 L33.76 6.44 L34.74 6.55 L35.67 6.88 L36.5 7.4 L37.2 8.1 L37.72 8.93 L38.05 9.86 L38.13 10.35 L38.16 21.65 L37.17 21.86 L36.22 21.85 L34.34 22.21 L32.65 23.17 L31.92 23.82 L31.28 24.6 L30.78 25.49 L30.14 27.47 L30.11 31.29 L30.18 32.66 L30.1 34.21 L30.19 35.99 Z"/><path d="M30.04 36.36 L7.99 36.35 L7.26 36.25 L6.33 35.92 L5.5 35.4 L4.96 34.89 L4.51 34.3 L4.09 33.41 L3.9 32.7 L3.84 31.96 L3.84 10.84 L3.95 9.86 L4.09 9.39 L4.39 8.71 L4.65 8.29 L5.13 7.73 L5.9 7.11 L6.79 6.69 L7.26 6.55 L7.99 6.45 L33.76 6.44 L34.74 6.55 L35.44 6.77 L36.1 7.11 L36.5 7.4 L37.2 8.1 L37.61 8.71 L37.83 9.16 L38.1 10.1 L38.16 10.84 L38.16 21.77"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path d="M22.76 27.56 L29.99 27.56"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="ko i" d="M11.32 15.68 L17.04 21.4 L11.32 27.12"/><path class="ko i" d="M22.76 27.56 H30.24"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V31.96 A4.4 4.4 0 0 1 33.76 36.36 H8.24 A4.4 4.4 0 0 1 3.84 31.96 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#12B886" stroke="#12B886"/><path d="M11.32 15.68 L17.04 21.4 L11.32 27.12" fill="none" stroke="#fff"/><path d="M22.76 27.56 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
