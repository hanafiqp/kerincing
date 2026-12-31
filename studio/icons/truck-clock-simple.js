// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "truck-clock-simple",
  label: "Truck clock simple",
  group: "Orders & delivery",
  story: "Truck pulls up, hands tick",
  color: "#FF8A3D",
  accent: "#B98CFF",
  body: "metal",
  size: 3,
  simple: "truck-clock",
  line: `<g data-part="base"><path class="s n" d="M20 31 L6.53 30.96 L6.07 30.85 L5.24 30.43 L4.57 29.76 L4.15 28.93 L4 28 L4 10 L4.15 9.07 L4.33 8.64 L4.57 8.24 L5.24 7.57 L6.07 7.15 L7 7 L21 7 L21.93 7.15 L22.36 7.33 L22.76 7.57 L23.43 8.24 L23.85 9.07 L24 10 L23.96 24.41 L22.91 25.63 L21.83 27.22 L20.95 28.94 L20.3 30.75 Z"/><path class="s" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path d="M9.5 31 L6.75 30.99 L6.26 30.91 L5.79 30.75 L5.16 30.37 L4.63 29.84 L4.25 29.21 L4.04 28.49 L4 28 L4.01 9.75 L4.09 9.26 L4.25 8.79 L4.63 8.16 L5.16 7.63 L5.79 7.25 L6.51 7.04 L7 7 L21 7 L21.49 7.04 L22.21 7.25 L22.64 7.49 L23.03 7.79 L23.51 8.36 L23.75 8.79 L23.91 9.26 L23.99 9.75 L24 24 M20 31 L17.5 31 M24 14 L31.5 14 L37.1 19.6"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5"/><path class="gap b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="i" d="M24 14 H31.5 L38.5 21 V31 H24"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M24 14 H31.5 L38.5 21 V31 H24" fill="none" stroke="#FF8A3D"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#B98CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#B98CFF"/></g></g></g></svg>`,
  parts: {base: null, mark: null, hands: "mark"},
  motion: [{verb: "slide", part: "base", by: [-1.5, 0], hold: 50, sfx: "engine"}, {verb: "spin", part: "hands", pivot: [36.5, 36.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
