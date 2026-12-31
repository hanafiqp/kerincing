// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-heart-simple",
  label: "Bicycle heart simple",
  group: "Rides",
  story: "Bike rolls off, heart beats",
  color: "#E14FA8",
  accent: "#FFC83D",
  body: "metal",
  size: 1,
  simple: "bicycle-heart",
  line: `<g data-part="base"><path class="s" d="M10 28 L16.6 16.56 L27.6 16.56 L21.44 28 L10 28 Z"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path d="M25.42 28.49 L25.44 27.26 L25.62 26.29 L26.05 25.14 L26.55 24.28 L27.33 23.33 L28.08 22.69 L29.14 22.05 L30.05 21.69 L31.02 21.47 L32.25 21.4 L33.47 21.57 L34.41 21.86 L35.51 22.41 L36.49 23.16 L37.31 24.08 L37.84 24.92"/><path d="M31.05 24.9 L26.72 10.84 L31.12 10.84 M16.6 16.56 L15.28 11.72 M12.2 11.72 L18.36 11.72"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z"/><path class="i" d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z"/><path class="i" d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z"/><path class="i" d="M32 28 L26.72 10.84 h4.4"/><path class="i" d="M16.6 16.56 l-1.32 -4.84"/><path class="i" d="M12.2 11.72 h6.16"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M10 28 L16.6 16.56 h11 l-6.16 11.44 Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M16.6 28 A6.6 6.6 0 0 1 10 34.6 A6.6 6.6 0 0 1 3.4 28 A6.6 6.6 0 0 1 10 21.4 A6.6 6.6 0 0 1 16.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M38.6 28 A6.6 6.6 0 0 1 32 34.6 A6.6 6.6 0 0 1 25.4 28 A6.6 6.6 0 0 1 32 21.4 A6.6 6.6 0 0 1 38.6 28 Z" fill="none" stroke="#E14FA8"/><path d="M32 28 L26.72 10.84 h4.4" fill="none" stroke="#E14FA8"/><path d="M16.6 16.56 l-1.32 -4.84" fill="none" stroke="#E14FA8"/><path d="M12.2 11.72 h6.16" fill="none" stroke="#E14FA8"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
