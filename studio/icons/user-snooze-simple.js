// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-snooze-simple",
  label: "User snooze simple",
  group: "User roles",
  story: "Head turns, moon rocks",
  color: "#12B5CB",
  accent: "#9B6BFF",
  body: "creature",
  size: 0.8,
  simple: "user-snooze",
  line: `<path class="s n" d="M22.5 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.46 36.78 L5.98 35.66 L6.61 34.61 L7.34 33.64 L8.47 32.47 L9.43 31.68 L10.47 30.98 L11.6 30.36 L13.23 29.67 L15 29.13 L16.42 28.84 L19.44 28.52 L21.56 28.52 L24.1 28.76 L23.91 29.29 L23.13 30.73 L22.53 32.26 L22.1 33.84 L21.71 36 L21.71 37.66 L21.82 38.75 L22.13 40.38 L22.44 41.43 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.84 38.79 L5.25 37.33 L5.91 35.79 L6.65 34.55 L7.53 33.42 L8.54 32.4 L9.86 31.37 L11.14 30.59 L12.75 29.85 L14.5 29.27 L16.14 28.89 L18.13 28.61 L19.96 28.51 L22.1 28.55 L24.13 28.76"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z"/><path class="gap b" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/><g data-part="mark"><path class="i" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "round", delay: 150}],
};
