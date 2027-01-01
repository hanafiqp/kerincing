// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-cloud-simple",
  label: "Lock cloud simple",
  group: "Locks & keys",
  story: "Shackle springs, cloud drifts",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-cloud",
  line: `<g data-part="bow"><path class="s n" d="M21.5 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.99 39.34 L6.36 38.65 L5.89 37.83 L5.52 36.47 L5.5 23 L5.6 22.06 L5.89 21.17 L6.66 19.99 L7.75 19.1 L8.61 18.72 L9.53 18.52 L32.47 18.52 L33.39 18.72 L34.25 19.1 L35.34 19.99 L36.11 21.17 L36.48 22.53 L36.5 23.5 L35.59 23.97 L33.78 24.26 L32.06 24.9 L30.42 25.68 L28.29 27.36 L27.71 28.06 L27.04 28.67 L26.17 29.15 L25.4 29.78 L23.98 31.24 L22.75 32.98 L22.23 33.94 L21.88 34.97 L21.39 37.13 L21.43 39.36 Z"/><path d="M21.5 40.5 L9.51 40.47 L8.56 40.26 L7.89 39.98 L7.09 39.43 L6.42 38.72 L6.02 38.11 L5.74 37.44 L5.56 36.73 L5.51 36.24 L5.5 23 L5.56 22.27 L5.82 21.33 L6.14 20.68 L6.57 20.09 L7.28 19.42 L8.11 18.92 L8.8 18.66 L9.76 18.51 L32.49 18.53 L33.44 18.74 L34.32 19.14 L35.09 19.73 L35.58 20.28 L36.08 21.11 L36.34 21.8 L36.47 22.51 L36.5 23.75"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path class="s ac" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap b" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/><g data-part="mark"><path class="i" d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.1 43 A4.7 4.7 0 0 1 31.5 33.7 A5.9 5.9 0 0 1 42.1 33.4 A4.9 4.9 0 0 1 41.1 43 Z" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "wind", delay: 150}],
};
