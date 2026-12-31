// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-check-simple",
  label: "Tag check simple",
  group: "Basic shopping",
  story: "Tag swings, check lands",
  color: "#FFB020",
  accent: "#2FC274",
  body: "paper",
  size: 0.5,
  simple: "tag-check",
  line: `<g data-part="base"><path class="s n" d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.24 36.36 L6.48 23.6 L6.15 23.24 L5.62 22.41 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.28 8.17 L5.63 7.32 L6.19 6.59 L6.92 6.03 L7.77 5.68 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.79 20.83 L37.11 21.75 L37.19 22.23 L37.19 23.21 L36.98 24.16 L36.79 24.61 L36.28 25.43 L31.03 30.73 L29.1 30.64 L28.11 30.78 L26.28 31.48 L25.47 32.03 L24.78 32.7 L23.93 33.87 L23.24 35.66 L23.1 37.09 Z"/><path d="M23.05 37.56 L22.08 37.61 L21.12 37.45 L20.22 37.08 L19.42 36.53 L6.48 23.6 L6 23.04 L5.62 22.41 L5.28 21.49 L5.16 20.52 L5.17 8.84 L5.29 8.13 L5.55 7.46 L5.95 6.86 L6.46 6.35 L7.06 5.95 L7.5 5.76 L7.96 5.63 L8.44 5.57 L20.12 5.56 L21.09 5.68 L21.79 5.92 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.98 21.28 L37.19 22.23 L37.19 23.21 L36.98 24.16 L36.56 25.03 L35.96 25.8 L31.03 30.73"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
