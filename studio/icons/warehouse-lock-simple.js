// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-lock-simple",
  label: "Warehouse lock simple",
  group: "Building actions",
  story: "Shutter moves, lock snaps",
  color: "#7C8DB5",
  accent: "#FFC83D",
  body: "metal",
  size: 7,
  simple: "warehouse-lock",
  line: `<g data-part="base"><path class="s n" d="M22.24 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 20.52 L34.81 20.7 L32.67 21.31 L31.66 21.73 L29.8 22.87 L28.29 24.41 L27.68 25.28 L26.71 27.1 L26.36 28.03 L25.89 29.9 L25.13 30.55 L24.51 31.31 L23.43 33.03 L22.81 34.99 L22.69 37.06 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 20.56 M11.76 38.2 L11.76 23.24 L29.24 23.24"/><path d="M11.76 30.72 L24.75 30.72"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
