// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-search-simple",
  label: "Bookmark search simple",
  group: "Reading & notes",
  story: "Ribbon drops, lens looks round",
  color: "#FF6B57",
  accent: "#46C8FF",
  body: "paper",
  size: 0.8,
  simple: "bookmark-search",
  line: `<g data-part="ribbon"><path class="s n" d="M23.04 30.73 L21 29.32 L9.56 37.24 L9.56 9.96 L9.67 8.98 L10 8.05 L10.23 7.62 L10.85 6.85 L11.62 6.23 L12.51 5.81 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L31.15 6.85 L31.77 7.62 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 22.36 L32.04 22.83 L31.52 22.9 L30.52 23.18 L28.64 24.06 L26.12 25.92 L24.21 28.41 L23.93 28.85 L23.29 30.28 Z"/><path d="M23.04 30.73 L21 29.32 L9.56 37.24 L9.57 9.71 L9.73 8.74 L10 8.05 L10.37 7.41 L11.03 6.68 L11.62 6.23 L12.51 5.81 L13.22 5.62 L13.96 5.56 L28.29 5.57 L29.02 5.67 L29.49 5.81 L29.95 6 L30.59 6.37 L31.32 7.03 L31.89 7.83 L32.19 8.51 L32.41 9.47 L32.44 22.61"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
