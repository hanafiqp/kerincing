// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-minus-simple",
  label: "Warehouse minus simple",
  group: "Building actions",
  story: "Shutter moves, minus slides",
  color: "#7C8DB5",
  accent: "#FF8F4A",
  body: "metal",
  size: 7,
  simple: "warehouse-minus",
  line: `<g data-part="base"><path class="s n" d="M23.24 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 29.85 L37.56 30.19 L36.57 30.1 L34.55 30.19 L33.38 30.12 L29.33 30.12 L28.3 30.27 L27.25 30.55 L26.29 31 L25.43 31.6 L24.04 33.17 L23.27 35.1 L23.22 37.16 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 30 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 29.97"/><path d="M11.76 30.72 L26.74 30.72"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
