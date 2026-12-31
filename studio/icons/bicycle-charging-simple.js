// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-charging-simple",
  label: "Bicycle charging simple",
  group: "Rides",
  story: "Bike rolls off, bolt zaps",
  color: "#E14FA8",
  accent: "#FFC83D",
  body: "metal",
  size: 1,
  simple: "bicycle-charging",
  line: `<g data-part="base"><path class="s" d="M10 28 L16.6 16.56 L27.6 16.56 L21.44 28 L10 28 Z"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path d="M27 32.31 L26.28 31.3 L25.77 30.18 L25.47 28.98 L25.4 28 L25.52 26.77 L25.86 25.59 L26.28 24.7 L27 23.69 L27.88 22.84 L28.7 22.28 L29.82 21.77 L31.02 21.47 L32.25 21.4 L33.47 21.57 L34.41 21.86 L35.51 22.41"/><path d="M31.56 26.57 L26.72 10.84 L31.12 10.84 M16.6 16.56 L15.28 11.72 M12.2 11.72 L18.36 11.72"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path class="i" d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path class="i" d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z"/><path class="i" d="M32 28 L26.72 10.84 h4.4"/><path class="i" d="M16.6 16.56 l-1.32 -4.84"/><path class="i" d="M12.2 11.72 h6.16"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M32 28 L26.72 10.84 h4.4" fill="none" stroke="#E14FA8"/><path d="M16.6 16.56 l-1.32 -4.84" fill="none" stroke="#E14FA8"/><path d="M12.2 11.72 h6.16" fill="none" stroke="#E14FA8"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
