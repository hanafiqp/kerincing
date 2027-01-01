// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "tag-plus-simple",
  label: "Tag plus simple",
  group: "Basic shopping",
  story: "Tag swings, plus spins in",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.5,
  simple: "tag-plus",
  line: `<g data-part="base"><path class="s n" d="M22.81 37.59 L21.83 37.59 L20.88 37.38 L20.01 36.96 L19.61 36.68 L6.48 23.6 L5.86 22.84 L5.42 21.96 L5.28 21.49 L5.16 20.52 L5.16 9.08 L5.19 8.62 L5.43 7.73 L5.89 6.94 L6.54 6.29 L7.33 5.83 L8.22 5.59 L20.12 5.56 L21.09 5.68 L21.56 5.82 L22.44 6.26 L23.2 6.88 L35.96 19.64 L36.56 20.41 L36.79 20.83 L37.11 21.75 L37.22 22.72 L36.29 23.2 L35.38 23.25 L34.5 23.45 L33.66 23.81 L32.89 24.32 L32.17 24.88 L31.56 25.57 L31.01 26.28 L30.6 27.1 L30.15 28.91 L30.13 29.86 L29.47 30.11 L27.68 30.45 L26.77 30.75 L25.95 31.21 L24.58 32.43 L24.04 33.17 L23.64 33.99 L23.22 35.75 L23.2 36.65 Z"/><path d="M23.05 37.56 L22.08 37.61 L21.12 37.45 L20.22 37.08 L19.42 36.53 L6.48 23.6 L6 23.04 L5.73 22.63 L5.35 21.73 L5.17 20.77 L5.16 9.08 L5.19 8.6 L5.36 7.9 L5.67 7.25 L6.11 6.68 L6.65 6.2 L7.28 5.85 L7.96 5.63 L8.44 5.57 L20.12 5.56 L21.09 5.68 L22.01 6.02 L22.64 6.4 L23.2 6.88 L36.13 19.82 L36.56 20.41 L36.98 21.28 L37.19 22.23 L37.21 22.96"/><circle class="pt" cx="13.96" cy="14.36" r="2.6"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z"/><circle class="ko pt" cx="13.96" cy="14.36" r="2.6"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 9.08 A3.52 3.52 0 0 1 8.68 5.56 H20.12 A4.4 4.4 0 0 1 23.2 6.88 L35.96 19.64 A4.4 4.4 0 0 1 35.96 25.8 L25.4 36.36 A4.4 4.4 0 0 1 19.24 36.36 L6.48 23.6 A4.4 4.4 0 0 1 5.16 20.52 Z" fill="#FFB020" stroke="#FFB020"/><circle cx="13.96" cy="14.36" r="2.6" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 4.5], amp: 11, cycles: 1, tone: "none", sfx: "touch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
