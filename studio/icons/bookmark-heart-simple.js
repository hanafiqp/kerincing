// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-heart-simple",
  label: "Bookmark heart simple",
  group: "Reading & notes",
  story: "Ribbon drops, heart beats",
  color: "#FF6B57",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "bookmark-heart",
  line: `<g data-part="ribbon"><path class="s n" d="M23.45 31.02 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10 8.05 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 24.84 L30.34 25.39 L29.95 25.59 L29.09 25.86 L28.3 26.27 L27.6 26.82 L27.19 27.03 L26.23 27.96 L25.85 28.23 L25.28 28.92 L24.5 30.03 L24.13 30.86 Z"/><path d="M23.66 31.16 L21 29.32 L9.56 37.24 L9.57 9.71 L9.73 8.74 L10.11 7.83 L10.68 7.03 L11.41 6.37 L12.05 6 L12.51 5.81 L12.98 5.67 L13.71 5.57 L28.04 5.56 L28.78 5.62 L29.49 5.81 L30.38 6.23 L30.97 6.68 L31.63 7.41 L32 8.05 L32.33 8.98 L32.43 9.71 L32.44 24.84"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
