// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-x-simple",
  label: "Bookmark x simple",
  group: "Basic documents",
  story: "Ribbon drops, x shakes no",
  color: "#FF6B57",
  accent: "#FFC83D",
  body: "paper",
  size: 0.8,
  simple: "bookmark-x",
  line: `<g data-part="ribbon"><path class="s n" d="M25.09 32.15 L21 29.32 L9.56 37.24 L9.56 9.96 L9.67 8.98 L9.81 8.51 L10.23 7.62 L10.85 6.85 L11.22 6.52 L12.05 6 L12.51 5.81 L13.47 5.59 L28.53 5.59 L29.49 5.81 L30.38 6.23 L31.15 6.85 L31.77 7.62 L32 8.05 L32.33 8.98 L32.44 9.96 L32.44 24.84 L32.1 25.15 L31.15 25.13 L29.3 25.49 L28.86 25.67 L27.3 26.69 L26.64 27.36 L26.11 28.13 L25.71 28.98 L25.24 30.29 L25.19 31.73 Z"/><path d="M25.09 32.15 L21 29.32 L9.56 37.24 L9.57 9.71 L9.67 8.98 L9.89 8.28 L10.23 7.62 L10.85 6.85 L11.41 6.37 L12.28 5.89 L12.98 5.67 L13.96 5.56 L28.29 5.57 L29.02 5.67 L29.72 5.89 L30.38 6.23 L30.97 6.68 L31.63 7.41 L32 8.05 L32.33 8.98 L32.43 9.71 L32.44 25.09"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M9.56 9.96 A4.4 4.4 0 0 1 13.96 5.56 H28.04 A4.4 4.4 0 0 1 32.44 9.96 V37.24 L21 29.32 L9.56 37.24 Z" fill="#FF6B57" stroke="#FF6B57"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FFC83D"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {ribbon: null, mark: null},
  motion: [{verb: "slide", by: [0, 3], hold: 50, material: "drawer", part: "ribbon", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
