// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-plus-simple",
  label: "Filter plus simple",
  group: "Basic tools",
  story: "Funnel shakes, plus spins in",
  color: "#B565F2",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.8,
  simple: "filter-plus",
  line: `<g data-part="funnel"><path class="s n" d="M22.88 35.2 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 31.5 L24.89 32.15 L24.4 32.65 L23.85 33.5 L23.59 34.28 L23.46 34.43 L23.4 34.92 L23.28 35.07 Z"/><path d="M23.03 35.29 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 31.91"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "funnel"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
