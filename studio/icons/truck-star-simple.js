// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "truck-star-simple",
  label: "Truck star simple",
  group: "Tickets & parcels",
  story: "Truck pulls up, star twirls",
  color: "#FF8A3D",
  accent: "#5B7CFF",
  body: "metal",
  size: 3,
  simple: "truck-star",
  line: `<g data-part="base"><path class="s n" d="M23 31 L7 31 L6.53 30.96 L5.64 30.67 L5.24 30.43 L4.57 29.76 L4.15 28.93 L4 28 L4.04 9.53 L4.33 8.64 L4.88 7.88 L5.64 7.33 L6.53 7.04 L21 7 L21.93 7.15 L22.36 7.33 L22.76 7.57 L23.43 8.24 L23.85 9.07 L24 10 L24 29.5 L23.92 30.17 L23.79 30.19 L23.68 30.44 L23.56 30.46 L23.24 30.94 Z"/><path class="s" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path d="M9.5 31 L6.75 30.99 L6.03 30.84 L5.57 30.64 L4.97 30.21 L4.49 29.64 L4.16 28.97 L4.01 28.25 L4 10 L4.04 9.51 L4.16 9.03 L4.36 8.57 L4.63 8.16 L4.97 7.79 L5.36 7.49 L5.79 7.25 L6.26 7.09 L6.75 7.01 L21.25 7.01 L21.74 7.09 L22.43 7.36 L23.03 7.79 L23.37 8.16 L23.64 8.57 L23.84 9.03 L23.96 9.51 L24 10 L24 29.75 M23 31 L17.5 31 M24 14 L31.5 14 L38.5 21 L38.5 22.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5"/><path class="gap b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="b" d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z"/><path class="i" d="M24 14 H31.5 L38.5 21 V31 H24"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 31 H7 A3 3 0 0 1 4 28 V10 A3 3 0 0 1 7 7 H21 A3 3 0 0 1 24 10 V31 H17.5" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M17.5 32 A4 4 0 0 1 13.5 36 A4 4 0 0 1 9.5 32 A4 4 0 0 1 13.5 28 A4 4 0 0 1 17.5 32 Z" fill="#FF8A3D" stroke="#FF8A3D"/><path d="M24 14 H31.5 L38.5 21 V31 H24" fill="none" stroke="#FF8A3D"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", part: "base", by: [-1.5, 0], hold: 50, sfx: "engine"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
