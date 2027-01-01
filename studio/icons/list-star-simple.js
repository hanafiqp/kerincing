// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-star-simple",
  label: "List star simple",
  group: "Basic documents",
  story: "Lines slide, star twirls",
  color: "#FF9F1C",
  body: "ui",
  size: 1.1,
  simple: "list-star",
  line: `<g data-part="row1"><path class="liq" d="M14.5 9.5 L41 9.5 M14.5 21 L41 21 M14.5 32.5 L22.25 32.5"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><g data-part="mark"><path class="liq" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="row1"><path class="i o" d="M14.5 9.5 H41"/><path class="i o" d="M14.5 21 H41"/><path class="i o" d="M14.5 32.5 H30"/><circle class="pt" cx="6" cy="9.5" r="2.7"/><circle class="pt" cx="6" cy="21" r="2.7"/><circle class="pt" cx="6" cy="32.5" r="2.7"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i o" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="row1"><path d="M14.5 9.5 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 21 H41" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><path d="M14.5 32.5 H30" fill="none" stroke="#FF9F1C" stroke-width="4.8"/><circle cx="6" cy="9.5" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="21" r="2.7" fill="#FF9F1C"/><circle cx="6" cy="32.5" r="2.7" fill="#FF9F1C"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FF9F1C" stroke-width="4.8"/></g></g></svg>`,
  parts: {row1: null, mark: null},
  motion: [{verb: "slide", by: [2.5, 0], hold: 50, material: "switch", part: "row1", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
