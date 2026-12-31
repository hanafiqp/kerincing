// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-check-simple",
  label: "Bicycle check simple",
  group: "Rides",
  story: "Bike rolls off, check lands",
  color: "#E14FA8",
  accent: "#2FC274",
  body: "metal",
  size: 1,
  simple: "bicycle-check",
  line: `<g data-part="base"><path class="s" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path d="M26.28 31.3 L25.95 30.64 L25.69 29.95 L25.52 29.23 L25.42 28.49 L25.4 27.75 L25.47 27.02 L25.62 26.29 L25.86 25.59 L26.16 24.92 L26.55 24.28 L27 23.69 L27.51 23.16 L28.08 22.69 L28.7 22.28 L29.36 21.95 L30.05 21.69 L31.26 21.44 L32 21.4 L32.74 21.44 L33.47 21.57 L34.18 21.77 L34.86 22.05 L35.51 22.41 L36.12 22.84 L36.67 23.33 L37.16 23.88 L37.59 24.49 L37.95 25.14 L38.23 25.82 L38.43 26.53 L38.56 27.26"/><path d="M32 28 L26.72 10.84 h4.4 M16.6 16.56 l-1.32 -4.84 M12.2 11.72 h6.16"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path class="i" d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path class="i" d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z"/><path class="i" d="M32 28 L26.72 10.84 h4.4"/><path class="i" d="M16.6 16.56 l-1.32 -4.84"/><path class="i" d="M12.2 11.72 h6.16"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M32 28 L26.72 10.84 h4.4" fill="none" stroke="#E14FA8"/><path d="M16.6 16.56 l-1.32 -4.84" fill="none" stroke="#E14FA8"/><path d="M12.2 11.72 h6.16" fill="none" stroke="#E14FA8"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
