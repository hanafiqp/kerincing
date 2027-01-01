// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-search-simple",
  label: "Bank search simple",
  group: "Building actions",
  story: "Doors open, lens looks round",
  color: "#16A394",
  accent: "#FFC83D",
  body: "stone",
  size: 7,
  simple: "bank-search",
  line: `<g data-part="base"><path class="s" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path d="M9.12 21.4 L9.12 30.2 M17.04 21.4 L17.04 30.2 M24.96 21.4 L24.96 27.02 M5.16 36.8 L22.62 36.8"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.72 15.68 L21 5.56 L37.28 15.68 Z"/><path class="i" d="M9.12 21.4 V30.2"/><path class="i" d="M17.04 21.4 V30.2"/><path class="i" d="M24.96 21.4 V30.2"/><path class="i" d="M32.88 21.4 V30.2"/><path class="i" d="M5.16 36.8 H36.84"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.72 15.68 L21 5.56 L37.28 15.68 Z" fill="#16A394" stroke="#16A394"/><path d="M9.12 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M17.04 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M24.96 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M32.88 21.4 V30.2" fill="none" stroke="#16A394"/><path d="M5.16 36.8 H36.84" fill="none" stroke="#16A394"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#FFC83D"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "stamp", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
