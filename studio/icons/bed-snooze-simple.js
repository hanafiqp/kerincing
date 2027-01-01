// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-snooze-simple",
  label: "Bed snooze simple",
  group: "Stays",
  story: "Springs give, moon rocks",
  color: "#D6336C",
  accent: "#9B6BFF",
  body: "wood",
  size: 2,
  simple: "bed-snooze",
  line: `<g data-part="base"><path class="s n" d="M23.32 29.76 L18.36 29.76 L18.36 20.52 L32.5 20.54 L33.48 20.71 L34.42 21.06 L35.28 21.55 L36.04 22.2 L35.44 22.43 L34.22 22.55 L32.43 22.91 L30.18 23.84 L29.1 24.39 L27.58 25.39 L25.71 26.94 L24.91 27.86 L23.87 29.36 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L23.5 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32.5 20.54 L33.48 20.71 L34.42 21.06 L35.28 21.55 L36.04 22.2"/></g><g data-part="mark"><path class="s ac" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap b" d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z"/><path class="gap b" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/><g data-part="mark"><path class="i" d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M28.7 36.5 A7.8 7.8 0 1 1 44.3 36.5 A7.8 7.8 0 1 1 28.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M43.8 39 A8 8 0 1 1 34 29.2 A6.4 6.4 0 0 0 43.8 39 Z" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "round", delay: 150}],
};
