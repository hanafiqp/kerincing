// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-snooze-simple",
  label: "Bell snooze simple",
  group: "Reminders",
  story: "Bell swings, moon rocks",
  color: "#FFB020",
  accent: "#9B6BFF",
  body: "metal",
  size: 0.8,
  simple: "bell-snooze",
  line: `<g data-part="bell"><path class="s n" d="M32.1 22.53 L32.07 16.15 L31.81 14.35 L31.31 12.67 L30.37 10.75 L29.08 9.07 L28.16 8.19 L27.49 7.67 L26.01 6.79 L24.79 6.27 L23.92 6 L22.55 5.72 L21.59 5.62 L20.6 5.58 L19.12 5.66 L18.18 5.8 L16.84 6.13 L16 6.43 L14.8 6.99 L14.06 7.43 L13.04 8.19 L12.41 8.76 L11.57 9.71 L10.41 11.49 L9.61 13.5 L9.17 15.69 L9.1 17.08 L9.1 23.52 L4.96 31.34 L22.34 31.34 L23 31.03 L23.98 29.17 L24.89 27.88 L25.58 27.08 L27.18 25.71 L28.45 24.79 L29.82 24.01 L31.75 23.22 Z"/><path d="M32.1 22.78 L32.08 16.37 L31.93 14.99 L31.58 13.45 L31.29 12.62 L30.95 11.81 L30.55 11.05 L30.09 10.32 L29.58 9.63 L29.01 8.99 L28.4 8.4 L27.73 7.85 L26.84 7.24 L26.07 6.82 L25.05 6.37 L24.18 6.08 L23.05 5.8 L22.09 5.66 L21.11 5.59 L20.09 5.59 L19.11 5.66 L18.15 5.8 L17.24 6.01 L16.15 6.37 L15.33 6.72 L14.36 7.24 L13.64 7.72 L12.8 8.4 L12.19 8.99 L11.62 9.63 L11.11 10.32 L10.65 11.05 L10.25 11.81 L9.91 12.62 L9.45 14.1 L9.2 15.44 L9.11 16.61 L9.1 23.52 L4.96 31.34 L22.59 31.34"/><path d="M16 37.32 L16.38 37.91 L16.98 38.58 L17.51 39 L18.29 39.43 L19.16 39.73 L19.86 39.86 L20.85 39.9 L21.81 39.78"/></g><g data-part="mark"><path class="s ac" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z"/><path class="gap b" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/><g data-part="mark"><path class="i" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "round", delay: 150}],
};
