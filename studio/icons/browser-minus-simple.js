// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-minus-simple",
  label: "Browser minus simple",
  group: "Browser & web",
  story: "Window clicks, minus slides",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-minus",
  line: `<g data-part="window"><path class="s n" d="M23 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4 12 L4.08 11.01 L4.33 10.05 L4.72 9.14 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.86 6.72 L38.06 7.59 L38.73 8.31 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 30 L39.23 30.16 L36.32 30.1 L34 30.18 L32.58 30.11 L28.6 30.21 L27.42 30.48 L26.31 30.95 L25.41 31.66 L24.56 32.48 L23.96 33.47 L23.45 34.52 L23.23 35.66 L23.2 36.81 Z"/><path d="M23.25 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.42 35.88 L4.98 35.28 L4.61 34.64 L4.33 33.95 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.02 11.5 L4.13 10.77 L4.33 10.05 L4.61 9.36 L5.12 8.51 L5.59 7.94 L6.12 7.42 L6.72 6.98 L7.36 6.61 L8.05 6.33 L8.53 6.18 L9.01 6.08 L9.75 6.01 L34 6 L34.99 6.08 L35.95 6.33 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.41 7.94 L38.73 8.31 L39.15 8.93 L39.49 9.59 L39.67 10.05 L39.87 10.77 L39.95 11.26 L40 12 L40 30"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "touch"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
