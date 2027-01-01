// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-star-simple",
  label: "Map star simple",
  group: "Places on the map",
  story: "Map flutters, star twirls",
  color: "#F6A24A",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.1,
  simple: "map-star",
  line: `<g data-part="base"><path class="s n" d="M26.72 28.02 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L21.69 34.42 L22.16 34.15 L22.69 31.87 L23.57 30.43 L24.03 29.93 L24.36 29.74 L24.84 29.29 L26.02 28.6 L26.7 28.38 Z"/><path class="s n" d="M26.72 28.02 L26.72 10.84 L36.84 6.44 L36.84 22.14 L36.34 22.3 L35.34 22.35 L34.38 22.66 L33.01 23.26 L31.51 24.62 L30.47 26.39 L29.87 27.65 L29.56 27.89 L27.63 28.22 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L21.92 34.51 M15.28 6.44 L15.28 31.96"/><path d="M26.72 28.18 L26.72 10.84 L36.84 6.44 L36.84 22.05"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
