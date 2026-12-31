// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-edit-simple",
  label: "List edit simple",
  group: "Lists & layers",
  story: "Lines slide, pencil scribbles",
  color: "#FF9F1C",
  body: "ui",
  size: 1.1,
  simple: "list-edit",
  line: `<g data-part="row1"><path class="liq" d="M14.5 9.5 L41 9.5 M14.5 21 L41 21 M14.5 32.5 L26.75 32.5"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="liq" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="row1"><path class="i o" d="M14.5 9.5 H41"/><path class="i o" d="M14.5 21 H41"/><path class="i o" d="M14.5 32.5 H30"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="i o" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="row1"><path d="M14.5 9.5 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 21 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 32.5 H30" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><circle cx="6" cy="9.5" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="21" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="32.5" r="2.7" fill="#FF9F1C"/></g><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g></g></svg>`,
  parts: {row1: null, mark: null},
  motion: [{verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
