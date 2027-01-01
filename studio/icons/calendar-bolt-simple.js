// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "calendar-bolt-simple",
  label: "Calendar bolt simple",
  group: "Calls & calendar",
  story: "Slides out and back, then pops",
  color: "#FF6B5E",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "calendar-bolt",
  line: `<g data-part="page"><path class="s n" d="M26.5 41 L11.5 41 L10.5 40.93 L9.53 40.72 L8.15 40.14 L6.92 39.29 L5.9 38.19 L5.36 37.35 L4.94 36.45 L4.66 35.49 L4.52 34.5 L4.5 15 L4.57 14 L4.94 12.55 L5.36 11.65 L5.9 10.81 L6.55 10.05 L7.72 9.11 L8.59 8.63 L9.53 8.28 L10.5 8.07 L11.5 8 L31.5 8 L32.5 8.07 L33.95 8.44 L34.85 8.86 L35.69 9.4 L36.45 10.05 L37.1 10.81 L37.64 11.65 L38.06 12.55 L38.34 13.51 L38.48 14.5 L38.5 21.5 L37.2 21.82 L35.96 22.31 L34.83 23 L33.85 23.98 L31 27.54 L30.37 28.2 L28.76 30.26 L27.63 31.56 L25.97 33.77 L25.35 35.55 L25.3 36.5 L25.44 38.39 L25.73 39.29 L26.19 40.13 Z"/><path d="M26.75 41 L11.5 41 L10.5 40.93 L9.29 40.64 L8.59 40.37 L7.93 40.02 L7.31 39.6 L6.73 39.12 L6.21 38.58 L5.75 37.99 L5.24 37.13 L4.86 36.21 L4.61 35.24 L4.5 34 L4.5 14.75 L4.57 14 L4.78 13.03 L5.03 12.32 L5.48 11.43 L5.9 10.81 L6.38 10.23 L7.11 9.55 L7.72 9.11 L8.59 8.63 L9.29 8.36 L10.01 8.16 L10.75 8.04 L11.5 8 L31.5 8 L32.5 8.07 L33.47 8.28 L34.18 8.53 L34.85 8.86 L35.69 9.4 L36.27 9.88 L36.79 10.42 L37.25 11.01 L37.64 11.65 L38.06 12.55 L38.39 13.76 L38.5 14.75 L38.5 21.5"/><path d="M4.5 18.5 H38.5 M13.5 4 V11.5 M29.5 4 V11.5"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z"/><path class="i" d="M13.5 4 L13.5 8"/><path class="i" d="M29.5 4 L29.5 8"/><path class="ko i" d="M4.5 18.5 H38.5"/><path class="ko i" d="M13.5 8 L13.5 11.5"/><path class="ko i" d="M29.5 8 L29.5 11.5"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M11.5 8 H31.5 A7 7 0 0 1 38.5 15 V34 A7 7 0 0 1 31.5 41 H11.5 A7 7 0 0 1 4.5 34 V15 A7 7 0 0 1 11.5 8 Z" fill="#FF6B5E" stroke="#FF6B5E"/><path d="M13.5 4 L13.5 8" fill="none" stroke="#FF6B5E"/><path d="M29.5 4 L29.5 8" fill="none" stroke="#FF6B5E"/><path d="M4.5 18.5 H38.5" fill="none" stroke="#fff"/><path d="M13.5 8 L13.5 11.5" fill="none" stroke="#fff"/><path d="M29.5 8 L29.5 11.5" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2], hold: 60, material: "paper"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
