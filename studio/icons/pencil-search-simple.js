// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-search-simple",
  label: "Pencil search simple",
  group: "Find & link",
  story: "Pencil scribbles, lens looks round",
  color: "#FFC234",
  accent: "#46C8FF",
  body: "wood",
  size: 0.4,
  simple: "pencil-search",
  line: `<g data-part="pencil"><path class="s n" d="M23.03 30.47 L16 37.5 L5 40 L7.5 28.5 L29 5.5 L38.5 15 L30.08 23.38 L28.55 24.12 L26.14 25.89 L25.84 26.2 L25.62 26.58 L24.31 28.25 L23.86 28.98 L23.54 29.77 Z"/><path d="M23.21 30.29 L16 37.5 L5 40 L7.5 28.5 L29 5.5 L38.5 15 L30.24 23.26 M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path class="ko i" d="M23 11.5 L32.5 21"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M23 11.5 L32.5 21" fill="none" stroke="#fff"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {pencil: null, mark: null},
  motion: [{verb: "slide", by: [4, 0], hold: 50, sfx: "rasp", part: "pencil"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
