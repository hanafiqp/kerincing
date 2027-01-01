// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-download-simple",
  label: "Browser download simple",
  group: "World & web",
  story: "Window clicks, arrow drops in",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-download",
  line: `<g data-part="window"><path class="s n" d="M27.5 38 L9.5 37.98 L8.05 37.67 L7.14 37.28 L5.94 36.41 L5.27 35.69 L4.72 34.86 L4.33 33.95 L4.08 32.99 L4 32 L4 12 L4.08 11.01 L4.33 10.05 L4.72 9.14 L5.27 8.31 L6.31 7.27 L7.14 6.72 L8.05 6.33 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.86 6.72 L37.69 7.27 L38.41 7.94 L39.02 8.72 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 22 L37.71 21.35 L36.51 21.3 L35.32 21.35 L34.16 21.69 L33.08 22.22 L32.13 23.02 L31.33 23.97 L30.69 25.04 L30.25 26.23 L29.6 26.93 L27.86 27.82 L26.48 29.22 L25.96 30.05 L25.6 30.97 L25.33 31.91 L25.22 32.88 L25.46 34.82 L26.32 36.57 L26.89 37.33 Z"/><path d="M27.5 38 L10 38 L9.26 37.95 L8.77 37.87 L8.05 37.67 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.27 35.69 L4.72 34.86 L4.33 33.95 L4.08 32.99 L4 32 L4.01 11.75 L4.13 10.77 L4.33 10.05 L4.72 9.14 L5.27 8.31 L5.59 7.94 L6.12 7.42 L6.72 6.98 L7.14 6.72 L7.59 6.51 L8.29 6.25 L9.01 6.08 L9.75 6.01 L34 6 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L39.02 8.72 L39.28 9.14 L39.59 9.82 L39.82 10.53 L39.95 11.26 L40 12 L40 22"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#FF6FA5"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#FF6FA5"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "click"}, {verb: "slide", part: "mark", by: [0, 4.5], hold: 80, sfx: "drop", delay: 150}],
};
