// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-user-simple",
  label: "Lock user simple",
  group: "Access",
  story: "Slides out and back",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-user",
  line: `<g data-part="bow"><path class="s n" d="M23 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.6 36.94 L5.5 36 L5.5 23 L5.6 22.06 L6.1 20.75 L6.99 19.66 L7.75 19.1 L8.61 18.72 L10 18.5 L32.47 18.52 L33.39 18.72 L34.25 19.1 L35.34 19.99 L36.11 21.17 L35.06 21.72 L33.03 22.29 L31.13 23.15 L29.51 24.44 L28.79 25.16 L27.57 26.72 L26.45 29.38 L26.16 31.2 L26.17 32.96 L26.28 33.8 L26.71 35.38 L26.21 36.13 L25.27 37.02 L24.51 38.03 L23.85 39.16 Z"/><path d="M23 40.5 L9.51 40.47 L8.56 40.26 L7.89 39.98 L7.09 39.43 L6.57 38.91 L6.14 38.32 L5.74 37.44 L5.56 36.73 L5.5 36 L5.51 22.76 L5.56 22.27 L5.74 21.56 L6.02 20.89 L6.28 20.47 L6.91 19.73 L7.68 19.14 L8.56 18.74 L9.27 18.56 L9.76 18.51 L32.24 18.51 L32.73 18.56 L33.44 18.74 L34.11 19.02 L34.72 19.42 L35.27 19.91 L35.72 20.47 L36.08 21.11 L36.26 21.56"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#F43F5E"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch", sfx: "greet"}],
};
