// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-check-simple",
  label: "Filter check simple",
  group: "Basic tools",
  story: "Funnel shakes, check lands",
  color: "#B565F2",
  accent: "#2FC274",
  body: "plastic",
  size: 0.8,
  simple: "filter-check",
  line: `<g data-part="funnel"><path class="s n" d="M23.29 35.43 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 32.48 L24.27 33.33 L24.2 33.58 L23.92 33.91 L23.69 34.54 L23.57 34.65 L23.53 34.92 L23.41 35.04 L23.38 35.31 Z"/><path d="M23.25 35.41 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 32.41"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
