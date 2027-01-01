// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-star-simple",
  label: "Warehouse star simple",
  group: "Building actions",
  story: "Shutter moves, star twirls",
  color: "#7C8DB5",
  accent: "#FFC83D",
  body: "metal",
  size: 7,
  simple: "warehouse-star",
  line: `<g data-part="base"><path class="s n" d="M23.24 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 21.99 L37.09 22.31 L35.05 22.38 L34.07 22.72 L33.16 23.22 L32.31 23.78 L31.6 24.59 L30.98 25.42 L30.09 27.24 L29.57 27.89 L27.53 28.18 L26.48 28.49 L25.44 28.91 L23.76 30.26 L22.63 32.06 L22.16 34.13 L22.14 35.19 L22.73 37.25 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.3 M11.76 38.2 L11.76 23.24 L30.24 23.24 L30.24 26.73"/><path d="M11.76 30.72 L23.25 30.72"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
