// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-percent-simple",
  label: "Bank percent simple",
  group: "Building actions",
  story: "Doors open, percent tilts",
  color: "#16A394",
  accent: "#9B6BFF",
  body: "stone",
  size: 7,
  simple: "bank-percent",
  line: `<g data-part="base"><path class="s" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path d="M9.12 21.4 L9.12 30.2 M17.04 21.4 L17.04 30.2 M24.96 21.4 L24.96 24.58 M5.16 36.8 L22.87 36.8"/></g><g data-part="mark"><path class="liq" d="M42.8 30.2 L30.2 42.8"/><circle class="pt ac" cx="31.4" cy="31.4" r="2.9"/><circle class="pt ac" cx="41.6" cy="41.6" r="2.9"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path class="i" d="M9.12 21.4 V30.2"/><path class="i" d="M17.04 21.4 V30.2"/><path class="i" d="M24.96 21.4 V30.2"/><path class="i" d="M32.88 21.4 V30.2"/><path class="i" d="M5.16 36.8 H36.84"/></g><path class="gap b" d="M29.5 36.5 A7 7 0 1 1 43.5 36.5 A7 7 0 1 1 29.5 36.5 Z"/><path class="gap i" d="M42.8 30.2 L30.2 42.8"/><path class="gap b" d="M34.3 31.4 A2.9 2.9 0 0 1 31.4 34.3 A2.9 2.9 0 0 1 28.5 31.4 A2.9 2.9 0 0 1 31.4 28.5 A2.9 2.9 0 0 1 34.3 31.4 Z"/><path class="gap b" d="M44.5 41.6 A2.9 2.9 0 0 1 41.6 44.5 A2.9 2.9 0 0 1 38.7 41.6 A2.9 2.9 0 0 1 41.6 38.7 A2.9 2.9 0 0 1 44.5 41.6 Z"/><g data-part="mark"><path class="i" d="M42.8 30.2 L30.2 42.8"/><circle class="pt" cx="31.4" cy="31.4" r="2.9"/><circle class="pt" cx="41.6" cy="41.6" r="2.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 15.68 L21 5.56 L37.28 15.68 Z" fill="#16A394" stroke="#16A394"/><path d="M9.12 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M17.04 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M24.96 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M32.88 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M5.16 36.8 H36.84" fill="none" stroke="#16A394"/></g><path d="M29.5 36.5 A7 7 0 1 1 43.5 36.5 A7 7 0 1 1 29.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M42.8 30.2 L30.2 42.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M34.3 31.4 A2.9 2.9 0 0 1 31.4 34.3 A2.9 2.9 0 0 1 28.5 31.4 A2.9 2.9 0 0 1 31.4 28.5 A2.9 2.9 0 0 1 34.3 31.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.5 41.6 A2.9 2.9 0 0 1 41.6 44.5 A2.9 2.9 0 0 1 38.7 41.6 A2.9 2.9 0 0 1 41.6 38.7 A2.9 2.9 0 0 1 44.5 41.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M42.8 30.2 L30.2 42.8" fill="none" stroke="#9B6BFF"/><circle cx="31.4" cy="31.4" r="2.9" fill="#9B6BFF"/><circle cx="41.6" cy="41.6" r="2.9" fill="#9B6BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "stamp", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 14, cycles: 2, tone: "none", sfx: "percent", delay: 150}],
};
