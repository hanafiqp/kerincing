// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-plus-simple",
  label: "Bicycle plus simple",
  group: "Rides",
  story: "Bike rolls off, plus spins in",
  color: "#E14FA8",
  accent: "#5B7CFF",
  body: "metal",
  size: 1,
  simple: "bicycle-plus",
  line: `<g data-part="base"><path class="s" d="M10 28 L16.6 16.56 L27.6 16.56 L21.44 28 L10 28 Z"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path d="M26.05 30.86 L25.62 29.71 L25.44 28.74 L25.42 27.51 L25.62 26.29 L26.05 25.14 L26.55 24.28 L27.33 23.33 L28.08 22.69 L29.14 22.05 L30.05 21.69 L31.02 21.47 L32.25 21.4 L33.47 21.57 L34.41 21.86 L35.51 22.41 L36.31 23"/><path d="M31.27 25.62 L26.72 10.84 L31.12 10.84 M16.6 16.56 L15.28 11.72 M12.2 11.72 L18.36 11.72"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path class="i" d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path class="i" d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z"/><path class="i" d="M32 28 L26.72 10.84 h4.4"/><path class="i" d="M16.6 16.56 l-1.32 -4.84"/><path class="i" d="M12.2 11.72 h6.16"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M32 28 L26.72 10.84 h4.4" fill="none" stroke="#E14FA8"/><path d="M16.6 16.56 l-1.32 -4.84" fill="none" stroke="#E14FA8"/><path d="M12.2 11.72 h6.16" fill="none" stroke="#E14FA8"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
