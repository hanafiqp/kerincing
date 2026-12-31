// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-heart-simple",
  label: "Map heart simple",
  group: "Places on the map",
  story: "Map flutters, heart beats",
  color: "#F6A24A",
  accent: "#FF5C93",
  body: "paper",
  size: 1.1,
  simple: "map-heart",
  line: `<g data-part="base"><path class="s n" d="M26.72 27.04 L26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L22.6 34.78 L23.05 34.52 L23.36 32.8 L23.61 32.15 L23.66 31.79 L24.31 30.54 L24.4 30.19 L25.64 28.47 L26.68 27.51 Z"/><path class="s n" d="M26.72 27.04 L26.72 10.84 L36.84 6.44 L36.84 25.09 L36.45 25.32 L35.67 25.05 L34.05 24.85 L31.56 25.06 L31.17 25.22 L30.33 25.39 L29.95 25.59 L29.11 25.85 L28.34 26.25 L27.65 26.77 L27.26 26.97 Z"/><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 L5.16 36.36 L15.28 31.96 L22.83 34.86 M15.28 6.44 L15.28 31.96"/><path d="M26.72 27.19 L26.72 10.84 L36.84 6.44 L36.84 25.02"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36"/><path class="gap b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="b" d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z"/><path class="ko i" d="M15.28 6.44 V31.96"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M26.72 10.84 L15.28 6.44 L5.16 10.84 V36.36 L15.28 31.96 L26.72 36.36" fill="#F6A24A" stroke="#F6A24A"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M26.72 10.84 L36.84 6.44 V31.96 L26.72 36.36 Z" fill="#F6A24A" stroke="#F6A24A"/><path d="M15.28 6.44 V31.96" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 4, cycles: 1, tone: "none", sfx: "rustle", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
