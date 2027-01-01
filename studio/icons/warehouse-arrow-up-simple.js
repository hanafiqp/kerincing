// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-arrow-up-simple",
  label: "Warehouse arrow up simple",
  group: "Building actions",
  story: "Shutter moves, arrow darts",
  color: "#7C8DB5",
  accent: "#2FC274",
  body: "metal",
  size: 7,
  simple: "warehouse-arrow-up",
  line: `<g data-part="base"><path class="s n" d="M24.23 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.97 L37.15 23.17 L36.16 23.15 L35.19 23.31 L34.24 23.54 L33.36 24.03 L31.79 25.17 L31.14 25.9 L29.86 27.12 L29.31 27.78 L28.09 28.91 L27.54 29.54 L26.25 30.7 L25.12 32.09 L24.37 33.73 L24.18 34.61 L24.16 35.52 L24.2 36.42 L24.41 37.3 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 23.29 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 26.48"/><path d="M11.76 30.72 L25.99 30.72"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
