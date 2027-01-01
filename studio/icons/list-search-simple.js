// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-search-simple",
  label: "List search simple",
  group: "Basic documents",
  story: "Lines slide, lens looks round",
  color: "#FF9F1C",
  body: "ui",
  size: 1.1,
  simple: "list-search",
  line: `<g data-part="row1"><path class="liq" d="M14.5 9.5 L41 9.5 M14.5 21 L41 21 M14.5 32.5 L22.5 32.5"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="liq" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="row1"><path class="i o" d="M14.5 9.5 H41"/><path class="i o" d="M14.5 21 H41"/><path class="i o" d="M14.5 32.5 H30"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="i o" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i o" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="row1"><path d="M14.5 9.5 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 21 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 32.5 H30" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><circle cx="6" cy="9.5" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="21" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="32.5" r="2.7" fill="#FF9F1C"/></g><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g></g></svg>`,
  parts: {row1: null, mark: null},
  motion: [{verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1", sfx: "touch"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
