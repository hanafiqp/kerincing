// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-download-simple",
  label: "Map download simple",
  group: "Places on the map",
  story: "Map flutters, arrow drops in",
  color: "#F6A24A",
  accent: "#2FC274",
  body: "paper",
  size: 1.1,
  simple: "map-download",
  line: `<g data-part="base"><path class="s n" d="M26.72 28.51 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L25.8 36.01 L25.9 35.73 L25.71 35.44 L25.56 34.86 L25.39 34.55 L25.29 33.93 L25.22 33.3 L25.29 33.01 L25.28 32.04 L25.71 30.52 L26.71 28.9 Z"/><path class="s n" d="M26.72 28.51 L26.72 10.84 L36.84 6.44 L36.84 21.16 L36.28 21.3 L35.18 21.36 L34.64 21.52 L33.6 21.89 L32.66 22.54 L32.22 22.88 L31.44 23.7 L31.1 24.17 L30.57 25.23 L30.37 25.8 L30.27 26.46 L30.03 26.86 L29.57 26.95 L28.77 27.35 L27.26 28.35 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L25.8 36.01 M15.28 6.44 L15.28 31.96"/><path d="M26.72 28.68 L26.72 10.84 L36.84 6.44 L36.84 21.06"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#2FC274"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#2FC274"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};
