// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-arrow-down-simple",
  label: "Warehouse arrow down simple",
  group: "Building actions",
  story: "Shutter moves, arrow darts",
  color: "#7C8DB5",
  accent: "#FF8F4A",
  body: "metal",
  size: 7,
  simple: "warehouse-arrow-down",
  line: `<g data-part="base"><path class="s n" d="M23.74 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.48 L37.13 22.66 L36.13 22.66 L34.17 23.05 L32.45 24.11 L31.72 24.81 L31.12 25.64 L30.66 26.58 L30.31 27.52 L30.13 28.54 L30.11 30.5 L29.94 31.17 L28.22 31.6 L27.35 31.97 L26.6 32.47 L25.96 33.1 L24.82 34.57 L24.3 36.3 L24.14 37.22 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.79 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 27.48"/><path d="M11.76 30.72 L29.99 30.72"/></g><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
