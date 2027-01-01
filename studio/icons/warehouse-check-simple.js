// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-check-simple",
  label: "Warehouse check simple",
  group: "Building actions",
  story: "Shutter moves, check lands",
  color: "#7C8DB5",
  accent: "#2FC274",
  body: "metal",
  size: 7,
  simple: "warehouse-check",
  line: `<g data-part="base"><path class="s n" d="M22.74 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 27.89 L37.37 28.9 L34.26 32.5 L32.59 31.43 L31.56 30.98 L30.51 30.72 L29.47 30.66 L28.4 30.72 L27.38 30.97 L26.44 31.38 L25.62 31.94 L24.91 32.63 L24.25 33.4 L23.74 34.26 L23.39 35.19 L23.11 37.16 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 27.76 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 30.47"/><path d="M11.76 30.72 L28.24 30.72"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
