// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-check-simple",
  label: "Coffee cup check simple",
  group: "Everyday actions",
  story: "Cup clinks, check lands",
  color: "#F26B3A",
  accent: "#2FC274",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-check",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.23 36.35 L13.76 36.14 L12.35 35.69 L11.04 35.01 L9.86 34.12 L8.84 33.05 L8.27 32.24 L7.59 30.93 L7.14 29.52 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.79 28.05 L29.58 29.52 L29.31 30.47 L29.1 30.63 L27.98 30.79 L26.6 31.31 L25.96 31.67 L25.12 32.36 L24.61 32.89 L24.05 33.79 L23.4 35.09 L23.23 35.79 Z"/><path d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.47 36.36 L14.49 36.27 L13.76 36.14 L13.05 35.94 L12.35 35.69 L11.68 35.38 L11.04 35.01 L10.43 34.59 L9.86 34.12 L9.33 33.61 L8.84 33.05 L8.14 32.03 L7.59 30.93 L7.2 29.76 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 27.81 L29.74 28.55 L29.63 29.28 L29.31 30.47"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
