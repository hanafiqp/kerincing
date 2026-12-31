// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-eye-simple",
  label: "Bookmark eye simple",
  group: "Reading & notes",
  story: "Ribbon drops, eye blinks",
  color: "#FF6B57",
  accent: "#3F9BFF",
  body: "paper",
  size: 0.8,
  simple: "bookmark-eye",
  line: `<g data-part="ribbon"><path class="s n" d="M23.04 30.73 L21 29.32 L9.56 37.24 L9.59 9.47 L9.81 8.51 L10 8.05 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.98 5.67 L13.96 5.56 L28.53 5.59 L29.49 5.81 L30.38 6.23 L30.78 6.52 L31.48 7.22 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 23.85 L32.11 24.26 L31.24 24.5 L30.04 25.1 L29.6 25.25 L28.48 26.01 L28.07 26.22 L27.38 26.82 L26.99 27.06 L25.63 28.33 L24.68 29.39 L23.83 30.55 Z"/><path d="M23.25 30.88 L21 29.32 L9.56 37.24 L9.57 9.71 L9.73 8.74 L10.11 7.83 L10.68 7.03 L11.22 6.52 L11.83 6.11 L12.51 5.81 L12.98 5.67 L13.71 5.57 L25.32 5.56 L28.04 5.56 L28.78 5.62 L29.72 5.89 L30.38 6.23 L30.78 6.52 L31.32 7.03 L31.89 7.83 L32.19 8.51 L32.41 9.47 L32.44 23.85"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#3F9BFF"/><circle cx="36.5" cy="36.5" r="2.2" fill="#3F9BFF"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "view", delay: 150}],
};
