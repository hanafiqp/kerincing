// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-plus-simple",
  label: "Table plus simple",
  group: "Chart actions",
  story: "Rows line up, plus spins in",
  color: "#3B82F6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.6,
  simple: "table-plus",
  line: `<g data-part="base"><path class="s n" d="M22.97 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L4.95 34.3 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.95 8.5 L5.57 7.73 L5.94 7.4 L6.34 7.11 L7.23 6.69 L7.7 6.55 L8.68 6.44 L33.81 6.47 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.76 8.1 L37.28 8.93 L37.61 9.86 L37.69 10.35 L37.72 23.12 L35.08 23.28 L34.24 23.6 L32.68 24.39 L31.42 25.63 L30.57 27.24 L30.33 28.13 L30.11 29.88 L29.47 30.12 L27.7 30.42 L26.8 30.7 L25.39 31.71 L24.72 32.32 L24.18 33.03 L23.43 34.63 L23.24 35.48 Z"/><path d="M22.87 36.36 L8.19 36.33 L7.23 36.11 L6.34 35.69 L5.57 35.07 L4.95 34.3 L4.53 33.41 L4.39 32.94 L4.29 32.21 L4.29 10.59 L4.39 9.86 L4.72 8.93 L5.09 8.29 L5.75 7.56 L6.34 7.11 L7 6.77 L7.94 6.5 L8.68 6.44 L33.32 6.44 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.76 8.1 L37.17 8.71 L37.39 9.16 L37.66 10.1 L37.72 10.84 L37.72 23.02"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 L30.98 26.24"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
