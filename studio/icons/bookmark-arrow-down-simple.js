// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-arrow-down-simple",
  label: "Bookmark arrow down simple",
  group: "Reading & notes",
  story: "Ribbon drops, arrow darts",
  color: "#FF6B57",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "bookmark-arrow-down",
  line: `<g data-part="ribbon"><path class="s n" d="M25.9 32.71 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10 8.05 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 23.85 L32.14 24.43 L31.43 25.15 L30.86 26 L30.44 26.95 L30.19 27.98 L30.14 28.53 L30.13 30.93 L29.93 31.18 L28.99 31.29 L27.68 31.76 L26.58 32.52 Z"/><path d="M25.9 32.71 L21 29.32 L9.56 37.24 L9.56 9.96 L9.62 9.22 L9.81 8.51 L10.11 7.83 L10.37 7.41 L11.03 6.68 L11.83 6.11 L12.74 5.73 L13.71 5.57 L28.29 5.57 L29.02 5.67 L29.49 5.81 L29.95 6 L30.59 6.37 L31.32 7.03 L31.89 7.83 L32.19 8.51 L32.41 9.47 L32.44 23.85"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FFC83D"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
