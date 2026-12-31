// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-code-simple",
  label: "Browser code simple",
  group: "Browser & web",
  story: "Window clicks, brackets type",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-code",
  line: `<g data-part="window"><path class="s n" d="M22 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4 12 L4.08 11.01 L4.33 10.05 L4.72 9.14 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.5 6.02 L34.5 6.02 L35.95 6.33 L37.28 6.98 L38.06 7.59 L39.02 8.72 L39.67 10.05 L39.98 11.5 L40 25 L38.98 25.12 L36.21 25.2 L33.44 25.14 L32.49 25.21 L30.56 25.6 L29.71 26.08 L28.9 26.64 L28.21 27.33 L25.57 30.21 L24.24 31.8 L23.42 32.63 L22.86 33.6 L22.47 34.64 L22.17 35.73 L22.15 36.86 Z"/><path d="M22.25 38 L10 38 L9.5 37.98 L8.77 37.87 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.31 36.73 L5.94 36.41 L5.42 35.88 L4.98 35.28 L4.61 34.64 L4.33 33.95 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.02 11.5 L4.13 10.77 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.59 7.94 L5.94 7.59 L6.51 7.12 L7.14 6.72 L8.05 6.33 L9.01 6.08 L10 6 L34.25 6.01 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.86 6.72 L37.49 7.12 L38.06 7.59 L38.58 8.12 L38.88 8.51 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.92 11.01 L40 12 L40 25"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#FF6FA5"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "typing", beats: 2, gap: 190, delay: 150}],
};
