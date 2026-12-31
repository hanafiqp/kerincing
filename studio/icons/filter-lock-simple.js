// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-lock-simple",
  label: "Filter lock simple",
  group: "Lists & layers",
  story: "Funnel shakes, lock snaps",
  color: "#B565F2",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.8,
  simple: "filter-lock",
  line: `<g data-part="funnel"><path class="s n" d="M22.46 34.97 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.95 30.73 L24.4 31.32 L23.65 32.5 L23.13 33.6 L23.08 34 L22.96 34.19 L22.82 34.78 Z"/><path d="M22.61 35.05 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 30.68"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {funnel: null, mark: null, shackle: "mark"},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
