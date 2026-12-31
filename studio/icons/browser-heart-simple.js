// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-heart-simple",
  label: "Browser heart simple",
  group: "World & web",
  story: "Window clicks, heart beats",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-heart",
  line: `<g data-part="window"><path class="s n" d="M23 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4 12 L4.18 10.53 L4.51 9.59 L4.98 8.72 L5.59 7.94 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.86 6.72 L38.06 7.59 L38.73 8.31 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 24.5 L38.89 24.95 L36.04 25.23 L35.09 25 L33.11 24.87 L32.1 24.96 L30.14 25.49 L28.23 26.33 L27.35 26.89 L25.78 28.3 L24.52 29.99 L24.08 30.95 L23.32 32.9 L23.06 34.97 L23.21 37.01 Z"/><path d="M23.25 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.59 36.06 L5.12 35.49 L4.72 34.86 L4.41 34.18 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.98 8.72 L5.42 8.12 L5.76 7.76 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.01 6.08 L10 6 L34.25 6.01 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L38.88 8.51 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.92 11.01 L40 12 L40 24.75"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
