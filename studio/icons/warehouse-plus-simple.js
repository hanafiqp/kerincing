// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-plus-simple",
  label: "Warehouse plus simple",
  group: "Building actions",
  story: "Shutter moves, plus spins in",
  color: "#7C8DB5",
  accent: "#FFC83D",
  body: "metal",
  size: 7,
  simple: "warehouse-plus",
  line: `<g data-part="base"><path class="s n" d="M23.24 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.97 L37.16 23.22 L35.22 23.26 L33.41 23.98 L31.85 25.11 L30.76 26.77 L30.41 27.71 L30.22 28.72 L30.15 29.71 L29.6 30.12 L28.61 30.2 L27.59 30.4 L26.74 30.81 L25.09 31.91 L24.4 32.63 L23.48 34.35 L23.25 35.29 L23.22 37.23 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 23.29 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 27.98"/><path d="M11.76 30.72 L26.74 30.72"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
