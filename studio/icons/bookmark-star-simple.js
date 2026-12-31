// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-star-simple",
  label: "Bookmark star simple",
  group: "Reading & notes",
  story: "Ribbon drops, star twirls",
  color: "#FF6B57",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "bookmark-star",
  line: `<g data-part="ribbon"><path class="s n" d="M23.04 30.73 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10.23 7.62 L10.85 6.85 L11.62 6.23 L12.51 5.81 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 23.35 L32.15 23.94 L31.79 24.29 L31.18 25.1 L29.87 27.65 L29.57 27.88 L27.15 28.31 L25.62 28.82 L24.37 29.72 L23.58 30.42 Z"/><path d="M23.04 30.73 L21 29.32 L9.56 37.24 L9.57 9.71 L9.73 8.74 L10.11 7.83 L10.68 7.03 L11.22 6.52 L11.83 6.11 L12.51 5.81 L12.98 5.67 L13.71 5.57 L25.32 5.56 L28.04 5.56 L28.78 5.62 L29.72 5.89 L30.38 6.23 L30.78 6.52 L31.32 7.03 L31.89 7.83 L32.19 8.51 L32.41 9.47 L32.44 23.6"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
