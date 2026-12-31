// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-arrow-up-simple",
  label: "Bookmark arrow up simple",
  group: "Reading & notes",
  story: "Ribbon drops, arrow darts",
  color: "#FF6B57",
  accent: "#2FC274",
  body: "paper",
  size: 0.8,
  simple: "bookmark-arrow-up",
  line: `<g data-part="ribbon"><path class="s n" d="M24.68 31.87 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10 8.05 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 24.34 L32.14 24.82 L31.19 25.88 L29.38 27.6 L27.72 29.32 L27.39 29.57 L25.39 31.71 Z"/><path d="M24.88 32.01 L21 29.32 L9.56 37.24 L9.57 9.71 L9.67 8.98 L9.89 8.28 L10.23 7.62 L10.85 6.85 L11.41 6.37 L12.28 5.89 L12.98 5.67 L13.96 5.56 L28.29 5.57 L29.02 5.67 L29.49 5.81 L30.17 6.11 L30.78 6.52 L31.32 7.03 L31.89 7.83 L32.19 8.51 L32.41 9.47 L32.44 24.34"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
