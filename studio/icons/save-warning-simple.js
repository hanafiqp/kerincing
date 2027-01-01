// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-warning-simple",
  label: "Save warning simple",
  group: "Lists & layers",
  story: "Shutter clicks, warning wobbles",
  color: "#E64980",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.6,
  simple: "save-warning",
  line: `<path class="s n" d="M29.95 37.24 L9.07 37.21 L8.58 37.13 L7.65 36.8 L6.82 36.28 L6.12 35.58 L5.6 34.75 L5.41 34.29 L5.27 33.82 L5.16 32.84 L5.16 9.96 L5.19 9.47 L5.41 8.51 L5.83 7.62 L6.45 6.85 L6.82 6.52 L7.65 6 L8.11 5.81 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 21.6 L34.88 22.04 L33.94 22.37 L33.07 22.86 L32.27 23.49 L31.55 24.17 L30.97 25.06 L30.21 27.06 L30.11 28.22 L30.19 35.99 L30.1 36.82 Z"/><path d="M29.95 37.24 L9.31 37.23 L8.58 37.13 L7.65 36.8 L6.82 36.28 L6.28 35.77 L5.83 35.18 L5.49 34.52 L5.27 33.82 L5.17 33.09 L5.16 9.96 L5.22 9.22 L5.49 8.28 L5.97 7.41 L6.45 6.85 L6.82 6.52 L7.22 6.23 L7.88 5.89 L8.58 5.67 L9.07 5.59 L27.16 5.56 L36.84 15.24 L36.84 21.69 M13.08 37.24 L13.08 25.8 L13.33 25.8 L28.92 25.8 L28.92 37.24"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<path class="b" d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z"/><g data-part="shutter"><path class="ko i" d="M13.96 5.56 V14.36 H24.52 V5.56"/></g><path class="ko i" d="M13.08 37.24 V25.8 H28.92 V37.24"/><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.56 5.56 H27.16 L36.84 15.24 V32.84 A4.4 4.4 0 0 1 32.44 37.24 H9.56 A4.4 4.4 0 0 1 5.16 32.84 V9.96 A4.4 4.4 0 0 1 9.56 5.56 Z" fill="#E64980" stroke="#E64980"/><g data-part="shutter"><path d="M13.96 5.56 V14.36 H24.52 V5.56" fill="none" stroke="#fff"/></g><path d="M13.08 37.24 V25.8 H28.92 V37.24" fill="none" stroke="#fff"/><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {shutter: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, material: "switch", part: "shutter"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
