// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-star-simple",
  label: "Filter star simple",
  group: "Lists & layers",
  story: "Funnel shakes, star twirls",
  color: "#B565F2",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.8,
  simple: "filter-star",
  line: `<g data-part="funnel"><path class="s n" d="M22.04 34.74 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 29.08 L24.84 29.29 L23.81 30.16 L23.7 30.39 L23.31 30.78 L22.76 31.68 L22.4 32.94 L22.11 34.48 Z"/><path d="M21.96 34.7 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 28.95"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
