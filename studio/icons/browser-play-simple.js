// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-play-simple",
  label: "Browser play simple",
  group: "World & web",
  story: "Window clicks, play pops",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-play",
  line: `<g data-part="window"><path class="s n" d="M25.5 38 L9.5 37.98 L8.05 37.67 L7.14 37.28 L5.94 36.41 L5.27 35.69 L4.72 34.86 L4.33 33.95 L4.02 32.5 L4.02 11.5 L4.18 10.53 L4.51 9.59 L4.98 8.72 L5.59 7.94 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.86 6.72 L38.06 7.59 L38.73 8.31 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 26.5 L39.23 26.39 L34.63 23.61 L33.44 23.23 L32.21 23.05 L31.02 23.17 L29.82 23.39 L27.8 24.61 L27 25.48 L26.35 26.47 L25.94 27.62 L25.64 28.76 L25.61 34.22 L25.67 35.18 L25.61 37.05 Z"/><path d="M25.5 38 L10 38 L9.26 37.95 L8.77 37.87 L8.05 37.67 L7.36 37.39 L6.72 37.02 L6.12 36.58 L5.59 36.06 L5.27 35.69 L4.85 35.07 L4.51 34.41 L4.25 33.71 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.98 8.72 L5.42 8.12 L5.76 7.76 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.01 6.08 L10 6 L34.25 6.01 L34.99 6.08 L35.71 6.25 L36.41 6.51 L37.07 6.85 L37.49 7.12 L38.06 7.59 L38.58 8.12 L38.88 8.51 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.92 11.01 L40 12 L40 26.5"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150}],
};
