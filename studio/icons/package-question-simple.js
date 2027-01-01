// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "package-question-simple",
  label: "Package question simple",
  group: "Orders & delivery",
  story: "Box thuds, question tilts",
  color: "#F0A04B",
  accent: "#5B7CFF",
  body: "paper",
  size: 1.4,
  simple: "package-question",
  line: `<g data-part="base"><path class="s n" d="M34.62 20.55 L34.62 12.13 L5.38 12.13 L5.38 28.47 L20 36.64 L26.02 33.28 L25.79 30.87 L25.92 29.63 L26.2 28.36 L26.62 27.09 L27.26 25.9 L28.47 24.21 L29.98 22.66 L31.86 21.59 L33.91 20.78 Z"/><path class="s" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L25.89 33.35 M34.62 20.55 L34.62 12.13 M20 20.3 L20 36.64"/></g><g data-part="mark"><path class="liq" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt ac" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13"/><path class="gap b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="b" d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z"/><path class="ko i" d="M20 20.3 L20 36.64"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.38 12.13 L5.38 28.47 L20 36.64 L34.62 28.47 L34.62 12.13" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 3.96 L34.62 12.13 L20 20.3 L5.38 12.13 Z" fill="#F0A04B" stroke="#F0A04B"/><path d="M20 20.3 L20 36.64" fill="none" stroke="#fff"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#5B7CFF"/><circle cx="36.5" cy="43.6" r="2.3" fill="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "chop", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};
