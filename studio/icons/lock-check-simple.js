// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-check-simple",
  label: "Lock check simple",
  group: "Access",
  story: "Shackle springs, check lands",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-check",
  line: `<g data-part="bow"><path class="s n" d="M24 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.6 36.94 L5.5 36 L5.52 22.53 L5.89 21.17 L6.36 20.35 L6.99 19.66 L7.75 19.1 L8.61 18.72 L9.53 18.52 L32 18.5 L33.39 18.72 L34.65 19.36 L35.64 20.35 L36.28 21.61 L36.5 23 L36.5 29.5 L36.03 30.47 L35.26 31.29 L34.68 32.09 L34.11 32.59 L33.08 31.7 L32.09 31.19 L31.01 30.8 L30 30.67 L28.94 30.67 L27.93 30.86 L26.91 31.16 L26.07 31.67 L25.26 32.27 L24.57 33 L23.56 34.72 L23.24 35.67 L23.2 36.66 L23.33 38.64 L23.71 39.57 Z"/><path d="M24 40.5 L9.51 40.47 L8.56 40.26 L7.89 39.98 L7.09 39.43 L6.57 38.91 L6.14 38.32 L5.82 37.67 L5.61 36.97 L5.51 36.24 L5.5 23 L5.61 22.03 L5.92 21.11 L6.42 20.28 L7.09 19.57 L7.68 19.14 L8.33 18.82 L9.03 18.61 L9.76 18.51 L32 18.5 L32.73 18.56 L33.44 18.74 L34.32 19.14 L34.72 19.42 L35.27 19.91 L35.86 20.68 L36.08 21.11 L36.34 21.8 L36.47 22.51 L36.5 23 L36.5 29.75"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
