// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-code-simple",
  label: "Lock code simple",
  group: "Locks & keys",
  story: "Shackle springs, brackets type",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-code",
  line: `<g data-part="bow"><path class="s n" d="M23.5 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.6 36.94 L5.5 36 L5.5 23 L5.6 22.06 L6.1 20.75 L6.99 19.66 L7.75 19.1 L8.61 18.72 L10 18.5 L32.47 18.52 L33.39 18.72 L34.25 19.1 L35.01 19.66 L35.64 20.35 L36.11 21.17 L36.4 22.06 L36.5 23 L36.5 25 L34.77 25.2 L32.97 25.17 L32.05 25.26 L31.13 25.43 L30.25 25.76 L29.46 26.25 L28.7 26.79 L28.05 27.47 L23.56 32.53 L22.9 33.42 L22.19 35.44 L22.15 36.51 L22.51 38.61 L22.9 39.6 Z"/><path d="M23.5 40.5 L9.51 40.47 L8.56 40.26 L7.89 39.98 L7.09 39.43 L6.57 38.91 L6.14 38.32 L5.74 37.44 L5.56 36.73 L5.5 36 L5.51 22.76 L5.61 22.03 L5.82 21.33 L6.14 20.68 L6.57 20.09 L7.28 19.42 L8.11 18.92 L8.8 18.66 L9.76 18.51 L32 18.5 L32.73 18.56 L33.67 18.82 L34.53 19.28 L35.27 19.91 L35.86 20.68 L36.26 21.56 L36.44 22.27 L36.5 23 L36.5 25"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#F43F5E"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
