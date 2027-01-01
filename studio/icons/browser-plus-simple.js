// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-plus-simple",
  label: "Browser plus simple",
  group: "Browser & web",
  story: "Window clicks, plus spins in",
  color: "#FF6FA5",
  body: "ui",
  size: 1.3,
  simple: "browser-plus",
  line: `<g data-part="window"><path class="s n" d="M23 38 L10 38 L9.01 37.92 L7.59 37.49 L6.72 37.02 L5.94 36.41 L4.98 35.28 L4.33 33.95 L4.08 32.99 L4 32 L4 12 L4.08 11.01 L4.33 10.05 L4.72 9.14 L5.27 8.31 L5.94 7.59 L6.72 6.98 L7.59 6.51 L8.53 6.18 L9.5 6.02 L34.5 6.02 L35.47 6.18 L36.86 6.72 L38.06 7.59 L38.73 8.31 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 24 L38.05 23.29 L35.97 23.21 L33.95 23.65 L33.03 24.18 L31.49 25.6 L30.9 26.46 L30.46 27.42 L30.2 28.47 L30.14 29.58 L29.69 30.17 L28.59 30.22 L27.54 30.46 L26.58 30.89 L25.63 31.43 L24.2 32.96 L23.67 33.87 L23.4 34.87 L23.21 35.89 L23.21 36.93 Z"/><path d="M23.25 38 L10 38 L9.01 37.92 L8.29 37.75 L7.59 37.49 L6.93 37.15 L6.51 36.88 L5.94 36.41 L5.59 36.06 L5.12 35.49 L4.72 34.86 L4.41 34.18 L4.18 33.47 L4.08 32.99 L4.01 32.25 L4.01 11.75 L4.08 11.01 L4.18 10.53 L4.33 10.05 L4.61 9.36 L4.85 8.93 L5.27 8.31 L5.59 7.94 L6.12 7.42 L6.93 6.85 L7.82 6.41 L8.77 6.13 L9.75 6.01 L34.25 6.01 L34.99 6.08 L35.47 6.18 L36.18 6.41 L36.64 6.61 L37.28 6.98 L37.88 7.42 L38.24 7.76 L38.73 8.31 L39.15 8.93 L39.49 9.59 L39.75 10.29 L39.87 10.77 L39.98 11.5 L40 12 L40 24"/><path d="M4 15.5 H40"/><circle class="pt" cx="10.5" cy="10.9" r="1.9"/></g><g data-part="mark"><path d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FF6FA5"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF6FA5"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
