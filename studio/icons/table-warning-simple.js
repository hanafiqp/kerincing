// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "table-warning-simple",
  label: "Table warning simple",
  group: "Chart actions",
  story: "Rows line up, warning wobbles",
  color: "#3B82F6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.6,
  simple: "table-warning",
  line: `<g data-part="base"><path class="s n" d="M29.87 36.36 L8.19 36.33 L7.7 36.25 L6.77 35.92 L5.94 35.4 L5.24 34.7 L4.72 33.87 L4.53 33.41 L4.39 32.94 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.72 8.93 L5.24 8.1 L5.94 7.4 L6.77 6.88 L7.7 6.55 L8.68 6.44 L33.32 6.44 L34.3 6.55 L35.23 6.88 L36.06 7.4 L36.43 7.73 L36.76 8.1 L37.28 8.93 L37.61 9.86 L37.69 10.35 L37.72 21.65 L36.76 21.85 L35.82 21.87 L34.89 22.04 L34 22.36 L32.38 23.36 L31.68 24.01 L31.09 24.79 L30.62 25.68 L30.34 26.75 L30.16 27.81 L30.1 32.08 L30.19 36 Z"/><path d="M30.08 36.36 L8.43 36.35 L7.7 36.25 L6.77 35.92 L5.94 35.4 L5.4 34.89 L4.95 34.3 L4.53 33.41 L4.34 32.7 L4.28 31.96 L4.28 10.84 L4.39 9.86 L4.53 9.39 L4.83 8.71 L5.09 8.29 L5.57 7.73 L6.34 7.11 L7 6.77 L7.46 6.61 L8.43 6.45 L33.32 6.44 L34.3 6.55 L35 6.77 L35.66 7.11 L36.06 7.4 L36.76 8.1 L37.17 8.71 L37.39 9.16 L37.66 10.1 L37.72 10.84 L37.72 21.77"/><path d="M15.72 16.12 V36.36"/><path d="M4.28 16.12 H37.72"/><path d="M4.28 26.24 L30.23 26.24"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z"/><path class="ko i" d="M15.72 16.12 V36.36"/><path class="ko i" d="M4.28 16.12 H37.72"/><path class="ko i" d="M4.28 26.24 H37.72"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 6.44 H33.32 A4.4 4.4 0 0 1 37.72 10.84 V31.96 A4.4 4.4 0 0 1 33.32 36.36 H8.68 A4.4 4.4 0 0 1 4.28 31.96 V10.84 A4.4 4.4 0 0 1 8.68 6.44 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M15.72 16.12 V36.36" fill="none" stroke="#fff"/><path d="M4.28 16.12 H37.72" fill="none" stroke="#fff"/><path d="M4.28 26.24 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "rows", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
