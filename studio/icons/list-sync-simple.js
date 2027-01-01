// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-sync-simple",
  label: "List sync simple",
  group: "Lists & layers",
  story: "Lines slide, arrows turn",
  color: "#FF9F1C",
  body: "ui",
  size: 1.1,
  simple: "list-sync",
  line: `<g data-part="row1"><path class="liq" d="M14.5 9.5 L41 9.5 M14.5 21 L41 21 M14.5 32.5 L22.5 32.5"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="liq" d="M44.2 35 A8 8 0 0 0 30 31.8 M28.8 38 A8 8 0 0 0 43 41.2 M30 27.6 V32.2 H34.6 M43 45.4 V40.8 H38.4"/></g>`,
  glyph: `<g data-part="row1"><path class="i o" d="M14.5 9.5 H41"/><path class="i o" d="M14.5 21 H41"/><path class="i o" d="M14.5 32.5 H30"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><path class="gap b" d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z"/><path class="gap i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="gap i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="gap i" d="M30 27.6 V32.2 H34.6"/><path class="gap i" d="M43 45.4 V40.8 H38.4"/><g data-part="mark"><path class="i o" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="i o" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="i o" d="M30 27.6 V32.2 H34.6"/><path class="i o" d="M43 45.4 V40.8 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="row1"><path d="M14.5 9.5 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 21 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 32.5 H30" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><circle cx="6" cy="9.5" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="21" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="32.5" r="2.7" fill="#FF9F1C"/></g><path d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g></g></svg>`,
  parts: {row1: null, mark: null},
  motion: [{verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};
