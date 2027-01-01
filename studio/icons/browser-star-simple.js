// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-star-simple",
  label: "Browser star simple",
  group: "World & web",
  story: "Window clicks, star twirls",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-star",
  line: `<g data-part="window"><path class="s n" d="M23 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4.02 11.5 L4.33 10.05 L4.98 8.72 L5.59 7.94 L6.72 6.98 L8.05 6.33 L9.5 6.02 L34 6 L35.47 6.18 L36.41 6.51 L37.28 6.98 L38.06 7.59 L38.73 8.31 L39.28 9.14 L39.67 10.05 L39.92 11.01 L40 12 L40 23 L37.91 22.37 L36.82 22.3 L35.73 22.32 L34.65 22.52 L33.62 22.91 L31.86 24.26 L31.15 25.11 L29.71 27.9 L27.52 28.19 L26.36 28.49 L25.28 28.98 L24.39 29.69 L23.54 30.49 L22.94 31.45 L22.51 32.5 L22.25 33.6 L22.19 34.73 L22.31 35.86 L22.62 36.95 Z"/><path d="M23 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.59 36.06 L5.12 35.49 L4.72 34.86 L4.41 34.18 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.59 7.94 L6.12 7.42 L6.93 6.85 L7.82 6.41 L8.77 6.13 L9.75 6.01 L34 6 L34.5 6.02 L35.23 6.13 L35.95 6.33 L36.41 6.51 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L39.02 8.72 L39.39 9.36 L39.67 10.05 L39.87 10.77 L39.98 11.5 L40 12 L40 23"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
