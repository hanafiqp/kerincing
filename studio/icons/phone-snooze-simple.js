// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "phone-snooze-simple",
  label: "Phone snooze simple",
  group: "Calls & robots",
  story: "Handset rattles, moon rocks",
  color: "#22C55E",
  accent: "#9B6BFF",
  body: "plastic",
  size: 0.7,
  simple: "phone-snooze",
  line: `<g data-part="handset"><path class="s n" d="M21.67 34.46 L20.04 33.69 L18.1 32.59 L16.27 31.35 L14.56 29.96 L12.97 28.44 L11.51 26.79 L10.18 25.02 L9.22 23.52 L7.95 21.13 L7.05 19.03 L6.19 16.37 L5.64 14.05 L5.26 11.64 L5.16 10.16 L5.34 9.18 L5.53 8.72 L6.06 7.88 L6.4 7.51 L7.21 6.93 L8.13 6.56 L8.62 6.47 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.86 20.04 L16.21 22.06 L17.79 23.92 L18.83 24.95 L19.95 25.9 L21.94 27.29 L24.08 28.44 L27.6 24.04 L28.48 24.41 L28.23 24.93 L27.06 25.81 L25.57 27.09 L24.34 28.62 L23.57 29.88 L22.92 31.2 L22.42 32.59 L22.06 34.02 Z"/><path d="M21.67 34.46 L19.84 33.59 L17.91 32.47 L16.27 31.35 L14.56 29.96 L13.12 28.6 L11.65 26.96 L10.31 25.2 L9.22 23.52 L8.04 21.34 L7.14 19.24 L6.31 16.82 L5.74 14.52 L5.36 12.37 L5.15 10.41 L5.22 9.67 L5.34 9.18 L5.53 8.72 L5.91 8.07 L6.4 7.51 L6.99 7.06 L7.66 6.72 L8.38 6.51 L9.12 6.44 L14.84 6.44 L18.36 14.8 L13.96 18.32 L14.98 20.25 L15.64 21.27 L16.35 22.26 L17.13 23.2 L17.96 24.1 L19.02 25.11 L19.95 25.9 L20.93 26.63 L21.94 27.29 L23 27.9 L24.08 28.44 L27.6 24.04 L28.73 24.52"/></g><g data-part="mark"><path class="s ac" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  glyph: `<g data-part="handset"><path class="b" d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z"/></g><path class="gap b" d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z"/><path class="gap b" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/><g data-part="mark"><path class="i" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="handset"><path d="M14.84 6.44 l3.52 8.36 l-4.4 3.52 c2.02 4.4 5.72 8.1 10.12 10.12 l3.52 -4.4 l8.36 3.52 v5.28 a3.96 3.96 0 0 1 -4.22 3.96 C17.04 35.92 6.48 25.36 5.16 10.66 A3.96 3.96 0 0 1 9.12 6.44 Z" fill="#22C55E" stroke="#22C55E"/></g><path d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {handset: null, mark: null},
  motion: [{verb: "ring", part: "handset", pivot: [21, 21.4], style: "rattle", amp: 7, cycles: 3, tone: "none", sfx: "phone-ring"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "round", delay: 150}],
};
