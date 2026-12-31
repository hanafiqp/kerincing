// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-minus-simple",
  label: "Bookmark minus simple",
  group: "Basic documents",
  story: "Ribbon drops, minus slides",
  color: "#FF6B57",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.8,
  simple: "bookmark-minus",
  line: `<g data-part="ribbon"><path class="s n" d="M24.68 31.87 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10 8.05 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.39 30.11 L31.44 30.18 L29.48 30.1 L28.04 30.28 L26.43 30.95 L25.79 31.3 L25.26 31.75 Z"/><path d="M24.88 32.01 L21 29.32 L9.56 37.24 L9.59 9.47 L9.73 8.74 L9.89 8.28 L10.23 7.62 L10.68 7.03 L11.22 6.52 L11.62 6.23 L12.05 6 L12.74 5.73 L13.47 5.59 L13.96 5.56 L28.29 5.57 L29.02 5.67 L29.95 6 L30.78 6.52 L31.48 7.22 L31.89 7.83 L32.11 8.28 L32.33 8.98 L32.43 9.71 L32.44 30.05"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
