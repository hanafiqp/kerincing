// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "truck-return-simple",
  label: "Truck return simple",
  group: "Orders & delivery",
  story: "Truck pulls up, arrow darts",
  color: "#FF8A3D",
  accent: "#9B6BFF",
  body: "metal",
  size: 3,
  simple: "truck-return",
  line: `<g data-part="base"><path class="s" d="M9.5 31 L6.75 30.99 L6.03 30.84 L5.57 30.64 L4.97 30.21 L4.49 29.64 L4.16 28.97 L4.01 28.25 L4 10 L4.04 9.51 L4.16 9.03 L4.36 8.57 L4.63 8.16 L4.97 7.79 L5.36 7.49 L6.03 7.16 L6.51 7.04 L7 7 L21.25 7.01 L21.97 7.16 L22.64 7.49 L23.21 7.97 L23.51 8.36 L23.75 8.79 L23.96 9.51 L24 10 L24 31 L17.5 31"/><path class="s" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path d="M24 14 L31.5 14 L38.5 21 L38.5 24.75"/></g><g data-part="mark"><path class="liq" d="M44 36.5 H29.5 M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5"/><path class="gap b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="i" d="M24 14 H31.5 L38.5 21 V31 H24"/></g><path class="gap i" d="M44 36.5 H29.5"/><path class="gap i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/><g data-part="mark"><path class="i" d="M44 36.5 H29.5"/><path class="i" d="M35.5 30.5 L29.5 36.5 L35.5 42.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M24 14 H31.5 L38.5 21 V31 H24" fill="none" stroke="#FF8A3D"/></g><path d="M44 36.5 H29.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 36.5 H29.5" fill="none" stroke="#9B6BFF"/><path d="M35.5 30.5 L29.5 36.5 L35.5 42.5" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", part: "base", by: [-1.5, 0], hold: 50, sfx: "engine"}, {part: "mark", verb: "slide", by: [-3.4, 0], hold: 70, sfx: "glide", delay: 150}],
};
