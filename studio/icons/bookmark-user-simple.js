// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-user-simple",
  label: "Bookmark user simple",
  group: "Reading & notes",
  story: "Slides out and back",
  color: "#FF6B57",
  accent: "#20C997",
  body: "paper",
  size: 0.8,
  simple: "bookmark-user",
  line: `<g data-part="ribbon"><path class="s n" d="M25.9 32.71 L21 29.32 L9.56 37.24 L9.56 9.96 L9.59 9.47 L9.81 8.51 L10.23 7.62 L10.85 6.85 L11.62 6.23 L12.51 5.81 L13.47 5.59 L24.64 5.56 L28.04 5.56 L29.02 5.67 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L31.77 7.62 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 22.36 L31.49 23 L30.99 23.21 L29.28 24.58 L28.54 25.35 L27.35 27.09 L26.92 28.04 L26.34 29.95 L26.18 30.91 L26.11 31.85 L26.15 32.33 Z"/><path d="M26.11 32.86 L21 29.32 L9.56 37.24 L9.56 9.96 L9.59 9.47 L9.73 8.74 L9.89 8.28 L10.23 7.62 L10.85 6.85 L11.62 6.23 L12.51 5.81 L12.98 5.67 L13.71 5.57 L28.29 5.57 L29.02 5.67 L29.49 5.81 L30.38 6.23 L31.15 6.85 L31.77 7.62 L32.19 8.51 L32.41 9.47 L32.44 22.36"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon", sfx: "greet"}],
};
