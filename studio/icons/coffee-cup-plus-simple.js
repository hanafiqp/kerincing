// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-plus-simple",
  label: "Coffee cup plus simple",
  group: "Everyday actions",
  story: "Cup clinks, plus spins in",
  color: "#F26B3A",
  accent: "#5B7CFF",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-plus",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.23 36.35 L13.76 36.14 L12.35 35.69 L11.04 35.01 L9.86 34.12 L8.84 33.05 L8.27 32.24 L7.59 30.93 L7.14 29.52 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 27.56 L29.74 28.55 L29.46 30 L29.19 30.13 L28.02 30.31 L27.26 30.54 L26.25 31.07 L25.27 31.74 L24.22 32.9 L23.66 33.91 L23.59 34.28 L23.28 35 L23.22 35.76 Z"/><path d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.47 36.36 L14.49 36.27 L13.76 36.14 L13.05 35.94 L12.35 35.69 L11.68 35.38 L11.04 35.01 L10.43 34.59 L9.86 34.12 L9.33 33.61 L8.84 33.05 L8.14 32.03 L7.59 30.93 L7.2 29.76 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 27.81 L29.71 28.79 L29.46 30"/><path d="M29.8 19.64 L32.5 19.67 L33.23 19.8 L34.16 20.15 L34.8 20.54 L35.55 21.19 L36.15 21.99 L36.57 22.89"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
