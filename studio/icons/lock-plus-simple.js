// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-plus-simple",
  label: "Lock plus simple",
  group: "Locks & keys",
  story: "Shackle springs, plus spins in",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-plus",
  line: `<g data-part="bow"><path class="s n" d="M24.5 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.6 36.94 L5.5 36 L5.5 23 L5.6 22.06 L6.1 20.75 L6.99 19.66 L7.75 19.1 L8.61 18.72 L10 18.5 L32.47 18.52 L33.39 18.72 L34.65 19.36 L35.34 19.99 L35.9 20.75 L36.28 21.61 L36.5 23 L34.51 23.45 L33.57 23.83 L32.71 24.38 L31.95 25.07 L31.28 25.81 L30.79 26.75 L30.41 27.7 L30.2 28.73 L30.11 29.74 L29.47 30.11 L28.46 30.23 L27.42 30.47 L26.47 30.88 L25.62 31.44 L24.21 32.92 L23.42 34.76 L23.22 35.75 L23.26 37.76 L23.99 39.64 Z"/><path d="M24.5 40.5 L9.76 40.49 L9.03 40.39 L8.11 40.08 L7.47 39.72 L6.73 39.09 L6.28 38.53 L5.82 37.67 L5.56 36.73 L5.5 36 L5.51 22.76 L5.56 22.27 L5.74 21.56 L6.02 20.89 L6.28 20.47 L6.91 19.73 L7.68 19.14 L8.56 18.74 L9.27 18.56 L9.76 18.51 L32.49 18.53 L33.2 18.66 L34.11 19.02 L34.72 19.42 L35.43 20.09 L35.86 20.68 L36.26 21.56 L36.44 22.27 L36.5 23"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#F43F5E"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
